/**
 * RegistroEntidades.js — descubrimiento dinámico de entidades.
 *
 * Cualquier clase de entidad añadida a app/ que cumpla la estructura base
 * (extends AbstractEntidad, con fields/nombreentidad) se registra sola al
 * cargarse y aparece como botón en el menú. No hace falta editar index.html
 * ni un manifiesto: basta con añadir el <script> de la clase (o dejar que
 * cargue el propio registro con cargarClase()).
 *
 * Además, la sola carpeta en app/ genera botón: generar_indice.js incluye
 * toda carpeta de primer nivel en el manifiesto, y construirBotones() pinta
 * también esas entidades aunque no se haya cargado ni clase ni estructura
 * (al pulsarlas, seleccionarEntidad muestra el error de entidad sin clase
 * ni estructura en el modal de error). Con el
 * arranque normal (`node servidor_et3.js`) o con
 * `node generar_indice.js --watch` el manifiesto se regenera solo al crear
 * o borrar carpetas en app/, así que el botón aparece o desaparece con la
 * carpeta sin regenerar nada a mano.
 */
(function () {
    'use strict';

    var REGISTRO_KEY = '__ET3_ENTIDADES__';

    var entorno = (typeof window !== 'undefined') ? window : globalThis;
    if (!entorno[REGISTRO_KEY]) entorno[REGISTRO_KEY] = {};

    var registro = entorno[REGISTRO_KEY];

    /**
     * Estructuras de entidad cargadas, indexadas por nombre.
     * Permiten que la clase general construya la interfaz de una entidad
     * aunque no exista una clase específica para ella.
     * @type {Object<string, Object>}
     */
    var estructurasCargadas = {};

    /**
     * Nombres de entidad del último manifiesto cargado (cargarDesdeIndice).
     * Incluye las entidades cuya carpeta existe en app/ pero sin clase ni
     * estructura cargada: esas también reciben botón en el menú.
     * @type {string[]}
     */
    var nombresIndice = [];

    /**
     * true cuando `nombresIndice` es la lista autoritativa del menú.
     * @type {boolean}
     */
    var listaAutoritativa = false;

    /**
     * Registra una clase de entidad. La clase debe tener un constructor
     * y cumplir la estructura base de entidad_estructura.js.
     * @param {string} nombre Nombre de la clase
     * @param {Function} Clase Constructor de la entidad
     */
    function registrar(nombre, Clase) {
        if (typeof nombre === 'string' && typeof Clase === 'function' &&
            /^[A-Za-z_$][\w$]*$/.test(nombre)) {
            // También en el entorno global para que Gestor_class la encuentre.
            registro[nombre] = Clase;
            entorno[nombre] = Clase;
        }
    }

    /** @returns {string[]} Nombres de entidades registradas, ordenados. */
    function nombres() {
        return Object.keys(registro).sort();
    }

    /** @returns {Function|null} Constructor registrado o null. */
    function obtener(nombre) {
        return typeof registro[nombre] === 'function' ? registro[nombre] : null;
    }

    // Inyección de <script>: funciona también abriendo index.html con file://.
    /**
     * Carga un script en el documento y espera a su carga.
     * @param {string} src Ruta del script.
     * @returns {Promise<boolean>} true si se cargó correctamente.
     */
    function loadScript(src) {
        if (typeof document === 'undefined') return Promise.resolve(false);
        var cargar = function () {
            return new Promise(function (resolve) {
                var script = document.createElement('script');
                script.src = src;
                // Timeout: si el servidor no responde nunca, que no se quede
                // toda la cadena de carga esperando a este script.
                var temporizador = setTimeout(function () { resolve(false); }, 10000);
                script.onload = function () { clearTimeout(temporizador); resolve(true); };
                script.onerror = function () { clearTimeout(temporizador); resolve(false); };
                document.head.appendChild(script);
            });
        };
        // Si el fichero no existe (carpeta vacia o en construccion) no se
        // inyecta el <script>: asi el navegador no muestra el 404 en consola
        // como error de la pagina. Con file:// el fetch falla y se carga
        // como hasta ahora.
        if (typeof fetch === 'undefined') return cargar();
        return fetch(src, { method: 'HEAD', cache: 'no-store' })
            .then(function (respuesta) {
                // Solo se evita la inyección si el servidor dice claramente que
                // no existe; 403/405/501 pueden ser límites del HEAD, no del GET.
                if (respuesta.status !== 404 && respuesta.status !== 410) return cargar();
                return false;
            })
            .catch(function () { return cargar(); });
    }

    /**
     * Carga dinámicamente el script de una clase si aún no está cargado.
     * Convención: app/<nombre>/<nombre>_Class.js, o un archivo explícito.
     * @param {string} nombre Nombre de la entidad.
     * @param {string} [archivo] Ruta explícita del script.
     * @returns {Promise<boolean>} true si la clase quedó disponible.
     */
    function cargarClase(nombre, archivo) {
        if (obtener(nombre)) return Promise.resolve(true);
        if (typeof document === 'undefined') return Promise.resolve(false);

        var src = archivo || ('./app/' + nombre + '/' + nombre + '_Class.js');
        var previo = document.querySelector('script[src="' + src + '"]');
        if (previo && !obtener(nombre)) {
            return Promise.resolve(false);
        }
        return loadScript(src).then(function () {
            var Clase = resolverGlobal(nombre);
            if (typeof Clase !== 'function') return false;
            // Sin estructura la clase no puede instanciarse: mejor no registrarla.
            if (!estructurasCargadas[nombre] && !resolverGlobal('estructura_' + nombre)) return false;
            registrar(nombre, Clase);
            return true;
        });
    }

    /**
     * Busca un binding global (clase, constante...).
     * @param {string} nombre Identificador global.
     * @returns {*} Valor encontrado o null.
     */
    function resolverGlobal(nombre) {
        if (entorno[nombre] !== undefined) return entorno[nombre];
        try {
            return eval(nombre);
        } catch (error) {
            return null;
        }
    }

    /**
     * Carga el fichero estructura_<entidad>.js antes que su clase.
     * @param {string} nombre Nombre de la entidad.
     * @param {string} [archivo] Ruta explícita del script.
     * @returns {Promise<boolean>} true si la estructura quedó disponible.
     */
    function cargarEstructura(nombre, archivo) {
        var src = archivo || ('./app/' + nombre + '/estructura_' + nombre + '.js');
        if (typeof document === 'undefined') return Promise.resolve(false);
        if (document.querySelector('script[src="' + src + '"]') && estructurasCargadas[nombre]) {
            return Promise.resolve(true);
        }
        return loadScript(src).then(function (ok) {
            if (!ok) return false;
            var estructura = resolverGlobal('estructura_' + nombre);
            if (estructura) estructurasCargadas[nombre] = estructura;
            return Boolean(estructura);
        });
    }

    /**
     * Registra una estructura en memoria (p. ej. cargada en tiempo real).
     * @param {string} nombre Nombre de la entidad.
     * @param {Object} estructura Estructura de la entidad.
     */
    function registrarEstructura(nombre, estructura) {
        if (typeof nombre === 'string' && estructura && typeof estructura === 'object') {
            estructurasCargadas[nombre] = estructura;
        }
    }

    /**
     * Devuelve la estructura cargada de una entidad (si existe).
     * @param {string} nombre Nombre de la entidad.
     * @returns {Object|null} Estructura cargada o null.
     */
    function obtenerEstructura(nombre) {
        return estructurasCargadas[nombre] || null;
    }

    /**
     * Carga el fichero *_tests.js de una entidad si el manifiesto lo conoce.
     * El botón TEST evalúa `persona_def_tests` / `persona_pruebas`, que viven en
     * ese fichero, así que deben cargarse junto a la clase.
     * @param {string} nombre Nombre de la entidad.
     * @param {Object} [manifest] Manifiesto del índice (por defecto el global).
     * @returns {Promise<boolean>} true si el fichero se cargó o ya estaba.
     */
    function cargarTests(nombre, manifest) {
        var indice = manifest || entorno.INDICE_ENTIDADES;
        var tests = indice && indice.tests;
        var src = tests && tests[nombre];
        if (!src) return Promise.resolve(false);
        if (typeof document === 'undefined') return Promise.resolve(false);
        if (document.querySelector('script[src="' + src + '"]')) return Promise.resolve(true);
        return loadScript(src);
    }

    /**
     * Descubre las carpetas que existen AHORA en app/ pidiendo su listado
     * al servidor (python -m http.server y servidor_et3.js lo devuelven).
     * Es lo que hace el alta/baja automático en el uso normal por HTTP:
     * una carpeta recién creada aparece y una borrada desaparece sin tocar
     * el manifiesto generado. Si el listado no está disponible (p. ej. la
     * página abierta con file://), devuelve null y se usa el manifiesto.
     * @returns {Promise<string[]|null>} Carpetas de app/ o null si no se pudo.
     */
    function descubrirCarpetas() {
        if (typeof fetch === 'undefined' || typeof document === 'undefined') {
            return Promise.resolve(null);
        }
        // Se pregunta al servidor por el listado de app/: funciona con
        // http.server, Live Server y servidor_et3.js.
        return fetch('./app/', { cache: 'no-store' })
            .then(function (respuesta) { return respuesta.ok ? respuesta.text() : null; })
            .then(function (texto) {
                if (!texto) return null;
                var nombres = [];
                var coincidencia;
                var patron = /href="([^"]+)\/"/g;
                while ((coincidencia = patron.exec(texto)) !== null) {
                    // Solo hijos directos del listado ("rol/", "./rol/"). Se ignoran
                    // rutas absolutas o enlaces al propio directorio (p. ej. "/app/"),
                    // que si no convierten "app" en una entidad fantasma.
                    var raw = coincidencia[1];
                    var partes = raw.split('/').filter(Boolean);
                    var nombre = partes[partes.length - 1];
                    var esHijoDirecto = raw.charAt(0) !== '/' && (partes.length === 1 || (partes.length === 2 && partes[0] === '.'));
                    if (esHijoDirecto && /^[A-Za-z_$][\w$]*$/.test(nombre) && nombres.indexOf(nombre) === -1) {
                        nombres.push(nombre);
                    }
                }
                return nombres.length > 0 ? nombres : null;
            })
            .catch(function () { return null; });
    }

    /**
     * Carga estructura, clase y tests de una entidad.
     * @param {string} nombre Nombre de la entidad.
     * @param {Object} [datos] Manifiesto con archivos/estructuras/tests.
     * @returns {Promise<boolean>} true si se cargó algo.
     */
    function cargarEntidad(nombre, datos) {
        var archivos = (datos && datos.archivos) || {};
        var estructuras = (datos && datos.estructuras) || {};
        return cargarEstructura(nombre, estructuras[nombre])
            .then(function () { return cargarClase(nombre, archivos[nombre]); })
            .then(function () { return cargarTests(nombre, datos); })
            .catch(function () { return false; });
    }

    /**
     * Descubre y carga TODAS las clases de entidad listadas en el índice
     * generado por generar_indice.js, sin editar index.html.
     * @returns {Promise<string[]>} Nombres de entidades disponibles.
     */    function cargarDesdeIndice() {
        var indice = entorno.INDICE_ENTIDADES;

        function seguir(datos) {
            // Sin manifiesto (no hay indice_entidades.js ni JSON) se descubre
            // igual desde el listado de app/ y se carga por convención.
            var manifest = datos || { entidades: [], estructuras: {}, archivos: {}, tests: {} };
            var lista = manifest.entidades || [];

            return descubrirCarpetas().then(function (descubiertas) {
                var enVivo = !!(descubiertas && descubiertas.length > 0);
                var aCargar = lista.slice();
                if (enVivo) {
                    descubiertas.forEach(function (nombre) {
                        if (aCargar.indexOf(nombre) === -1) aCargar.push(nombre);
                    });
                }

                // Botones YA: el menú no espera a que carguen todos los scripts.
                nombresIndice = enVivo ? descubiertas.slice() : aCargar.slice();
                listaAutoritativa = enVivo || lista.length > 0;
                construirBotones('botones_entidades');

                // Cargas en paralelo por entidad (estructura -> clase ->
                // tests dentro de cada una).
                var cargas = aCargar.map(function (nombre) {
                    return cargarEntidad(nombre, manifest);
                });
                var alTerminar = function () {
                    // La lista visible sale de la realidad:
                    //  - con listado del servidor manda él, pero se oculta una
                    //    entidad si falta un fichero que el manifiesto esperaba;
                    //  - sin listado, solo quedan las entidades que han cargado
                    //    y tampoco se muestran si falta algo esperado.
                    var archivosEsperados = (manifest && manifest.archivos) || {};
                    var estructurasEsperadas = (manifest && manifest.estructuras) || {};
                    var faltaAlgo = function (nombre) {
                        return (estructurasEsperadas[nombre] && !estructurasCargadas[nombre]) ||
                            (archivosEsperados[nombre] && !obtener(nombre));
                    };
                    if (enVivo) {
                        nombresIndice = descubiertas.filter(function (nombre) {
                            return !faltaAlgo(nombre);
                        });
                    } else {
                        nombresIndice = aCargar.filter(function (nombre) {
                            return !faltaAlgo(nombre) &&
                                (estructurasCargadas[nombre] || obtener(nombre));
                        });
                    }
                    if (!enVivo && lista.length === 0) {
                        listaAutoritativa = (nombresIndice.length > 0);
                    }
                    construirBotones('botones_entidades');
                    // Semilla la firma y activa el sondeo: con python -m http.server
                    // detecta alta/baja/cambio de ficheros y recarga la pagina.
                    comprobarCambiosApp().then(iniciarSondeoCambios, iniciarSondeoCambios);
                    return nombres();
                };
                return Promise.all(cargas).then(alTerminar, alTerminar);
            });
        }

        // Se prefiere el índice ya cargado; si no, se intenta el JSON
        // (fetch no funciona abriendo la página con file://).
        if (indice) return seguir(indice);
        if (typeof fetch !== 'undefined') {
            return fetch('./app/estructura_entidades.json')
                .then(function (r) { return r.ok ? r.json() : null; })
                .then(seguir)
                .catch(function () { return seguir(null); });
        }
        return seguir(null);
    }

    /**
     * Construye botones reales para todas las entidades registradas.
     * @param {string} contenedorId Id del elemento donde colocar los botones.
     */
    function construirBotones(contenedorId) {
        var contenedor = document.getElementById(contenedorId || 'botones_entidades');
        if (!contenedor) return;

        contenedor.innerHTML = '';

        var crearBoton = function (nombre) {
            var boton = document.createElement('button');
            boton.type = 'button';
            boton.className = 'boton-entidad text_menu_' + nombre;
            boton.textContent = nombre.replace(/_/g, ' ');
            boton.setAttribute('onclick', 'seleccionarEntidad("' + nombre + '");');
            return boton;
        };

        // Todas las entidades se muestran directamente en el menú, sin
        // distinción entre principales y secundarias ni botón "Mostrar más".
        var todas = nombres();
        // Una entidad puede existir solo como estructura (sin clase): la clase
        // general la levanta igualmente, así que también va al menú.
        Object.keys(estructurasCargadas).forEach(function (nombre) {
            if (todas.indexOf(nombre) === -1) todas.push(nombre);
        });
        // Y una entidad puede venir solo del manifiesto porque su carpeta
        // existe en app/ sin clase ni estructura todavía (carpeta vacía o en
        // construcción): el botón se genera igualmente; al pulsarlo,
        // seleccionarEntidad muestra el error de entidad sin clase ni estructura.
        nombresIndice.forEach(function (nombre) {
            if (todas.indexOf(nombre) === -1) todas.push(nombre);
        });
        todas.sort();

        // La lista autoritativa (listado real o entidades cargadas) manda: así
        // una entidad borrada no reaparece por seguir en memoria.
        if (listaAutoritativa) {
            todas = todas.filter(function (nombre) {
                return nombresIndice.indexOf(nombre) !== -1 || obtener(nombre);
            });
        }

        todas.forEach(function (nombre) {
            contenedor.appendChild(crearBoton(nombre));
        });

        // Botón "+" NUEVA CLASE siempre al final de #botones_entidades (estilo API).
        var nuevaClase = document.createElement('button');
        nuevaClase.type = 'button';
        nuevaClase.id = 'botonNuevaClase';
        nuevaClase.className = 'boton-entidad boton-nueva-clase';
        nuevaClase.title = 'Crear nueva clase (API)';
        nuevaClase.textContent = '+ Nueva clase';
        nuevaClase.setAttribute('onclick', 'mostrarApiNuevaClase();');
        contenedor.appendChild(nuevaClase);

        if (typeof window.setLang === 'function') window.setLang();
    }

    /**
     * Abre la documentación generada en `Documentation/index.html`.
     * También se invoca al pulsar F1.
     * @returns {Window|null} Ventana abierta, o null si no hay navegador.
     */
    function abrirDocumentacion() {
        var navegador = (typeof window !== 'undefined') ? window : null;
        if (!navegador || typeof navegador.open !== 'function') return null;
        return navegador.open('./Documentation/index.html', '_blank');
    }

    // F1 abre la documentación generada (evita la ayuda por defecto del navegador).
    if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
        document.addEventListener('keydown', function (event) {
            if (event.key === 'F1') {
                event.preventDefault();
                abrirDocumentacion();
            }
        });
    }

    // Al volver desde bfcache (atrás/adelante) los scripts no se reejecutan:
    // se vuelve a analizar app/ por si cambió mientras tanto.
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
        window.addEventListener('pageshow', function (event) {
            if (event.persisted) cargarDesdeIndice();
        });
    }

    /**
     * Firma de un fichero para detectar cambios (sirve con python -m http.server).
     * @param {string} url Ruta del fichero.
     * @returns {Promise<string>} Firma estable o 'missing'.
     */
    function firmaFichero(url) {
        if (typeof fetch === 'undefined') return Promise.resolve('nofetch');
        return fetch(url, { method: 'HEAD', cache: 'no-store' })
            .then(function (r) {
                if (!r || !r.ok) return 'missing:' + url;
                return 'ok:' + url + ':' + (r.headers.get('last-modified') || '') + ':' + (r.headers.get('content-length') || '');
            })
            .catch(function () {
                return fetch(url, { cache: 'no-store' }).then(function (r) {
                    if (!r || !r.ok) return 'missing:' + url;
                    return 'ok:' + url + ':' + (r.headers.get('last-modified') || '') + ':' + (r.headers.get('content-length') || '');
                }).catch(function () { return 'error:' + url; });
            });
    }

    var ultimaFirmaApp = null;
    var sondeoActivo = false;

    /**
     * Comprueba si ha cambiado la lista de carpetas o algun fichero esperado.
     * Al detectar cambio recarga la pagina para reflejar scripts nuevos o modificados.
     */
    function comprobarCambiosApp() {
        if (typeof fetch === 'undefined' || typeof document === 'undefined') return Promise.resolve();
        return descubrirCarpetas().then(function (carpetas) {
            var lista = carpetas ? carpetas.slice() : nombresIndice.slice();
            var peticiones = [];
            lista.forEach(function (nombre) {
                var base = './app/' + nombre + '/';
                peticiones.push(firmaFichero(base + 'estructura_' + nombre + '.js'));
                peticiones.push(firmaFichero(base + nombre + '_Class.js'));
            });
            return Promise.all(peticiones).then(function (firmas) {
                var firma = (carpetas ? 'L:' : 'M:') + lista.slice().sort().join(',') + '|' + firmas.join('|');
                if (ultimaFirmaApp === null) {
                    ultimaFirmaApp = firma;
                    return;
                }
                if (firma !== ultimaFirmaApp) {
                    ultimaFirmaApp = firma;
                    if (typeof location !== 'undefined' && location && typeof location.reload === 'function') {
                        location.reload();
                    }
                }
            });
        }).catch(function () { /* sin servidor/listado no se sondea */ });
    }

    /**
     * Activa el sondeo periodico de cambios en app/.
     */
    function iniciarSondeoCambios() {
        if (sondeoActivo || typeof window === 'undefined' || typeof window.setInterval !== 'function') return;
        if (typeof fetch === 'undefined') return;
        sondeoActivo = true;
        window.setInterval(comprobarCambiosApp, 2000);
    }

    var api = {
        registrar: registrar,
        nombres: nombres,
        nombresDelIndice: function () { return nombresIndice.slice(); },
        descubrirCarpetas: descubrirCarpetas,
        obtener: obtener,
        cargarEstructura: cargarEstructura,
        registrarEstructura: registrarEstructura,
        obtenerEstructura: obtenerEstructura,
        cargarClase: cargarClase,
        cargarTests: cargarTests,
        cargarDesdeIndice: cargarDesdeIndice,
        construirBotones: construirBotones,
        abrirDocumentacion: abrirDocumentacion,
        comprobarCambiosApp: comprobarCambiosApp,
        iniciarSondeoCambios: iniciarSondeoCambios
    };

    entorno.RegistroEntidades = api;

    // Compatibilidad con CommonJS/bun para pruebas
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
