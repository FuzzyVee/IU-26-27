/**
 * RegistroEntidades.js — descubrimiento dinámico de entidades.
 *
 * Cualquier clase de entidad añadida a app/ que cumpla la estructura base
 * (extends AbstractEntidad, con fields/nombreentidad) se registra sola al
 * cargarse y aparece como botón en el menú. No hace falta editar index.html
 * ni un manifiesto: basta con añadir el <script> de la clase (o dejar que
 * cargue el propio registro con cargarClase()).
 */
(function () {
    'use strict';

    var REGISTRO_KEY = '__ET3_ENTIDADES__';

    // Entidades que se muestran siempre en el menú; el resto queda tras "Mostrar más".
    var ENTIDADES_PRINCIPALES = [
        'persona',
        'usuario',
        'rol',
        'accion',
        'funcionalidad',
        'funcionalidad_accion',
        'rolaccionfuncionalidad'
    ];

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
        return new Promise(function (resolve) {
            var script = document.createElement('script');
            script.src = src;
            script.onload = function () { resolve(true); };
            script.onerror = function () { resolve(false); };
            document.head.appendChild(script);
        });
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
     * Descubre y carga TODAS las clases de entidad listadas en el índice
     * generado por generar_indice.js, sin editar index.html.
     * @returns {Promise<string[]>} Nombres de entidades disponibles.
     */    function cargarDesdeIndice() {
        var indice = entorno.INDICE_ENTIDADES;

        function seguir(datos) {
            if (!datos) return Promise.resolve(nombres());
            var lista = datos.entidades || [];
            var archivos = datos.archivos || {};
            var estructuras = datos.estructuras || {};
            var chain = Promise.resolve();
            lista.forEach(function (nombre) {
                chain = chain
                    .then(function () { return cargarEstructura(nombre, estructuras[nombre]); })
                    .then(function () { return cargarClase(nombre, archivos[nombre]); })
                    .then(function () { return cargarTests(nombre, datos); });
            });
            return chain.then(function () {
                construirBotones('botones_entidades');
                return nombres();
            });
        }

        // Se prefiere el índice ya cargado; si no, se intenta el JSON
        // (fetch no funciona abriendo la página con file://).
        if (indice) return seguir(indice);
        if (typeof fetch !== 'undefined') {
            return fetch('./app/estructura_entidades.json')
                .then(function (r) { return r.ok ? r.json() : null; })
                .then(seguir)
                .catch(function () { return nombres(); });
        }
        construirBotones('botones_entidades');
        return Promise.resolve(nombres());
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

        // Primero las entidades de siempre; el resto, escondido tras el botón.
        var todas = nombres();
        // Una entidad puede existir solo como estructura (sin clase): la clase
        // general la levanta igualmente, así que también va al menú.
        Object.keys(estructurasCargadas).forEach(function (nombre) {
            if (todas.indexOf(nombre) === -1) todas.push(nombre);
        });
        todas.sort();
        var principales = ENTIDADES_PRINCIPALES.filter(function (nombre) {
            return todas.indexOf(nombre) !== -1;
        });
        var extra = todas.filter(function (nombre) {
            return principales.indexOf(nombre) === -1;
        });

        principales.forEach(function (nombre) {
            contenedor.appendChild(crearBoton(nombre));
        });

        if (extra.length > 0) {
            var textoTraducido = function (clave, fallback) {
                return (entorno.traduccion && entorno.traduccion[clave])
                    ? entorno.traduccion[clave]
                    : fallback;
            };

            var toggle = document.createElement('button');
            toggle.type = 'button';
            toggle.id = 'botonMostrarMasEntidades';
            toggle.className = 'boton-entidad boton-mostrar-mas text_menu_show_more';
            toggle.setAttribute('aria-expanded', 'false');
            toggle.setAttribute('aria-controls', 'botones_entidades_extra');
            toggle.textContent = textoTraducido('text_menu_show_more', 'Mostrar más');

            var extraContainer = document.createElement('div');
            extraContainer.id = 'botones_entidades_extra';
            extraContainer.style.display = 'none';
            extraContainer.style.flexWrap = 'wrap';
            extraContainer.style.gap = '10px';
            extraContainer.style.width = '100%';
            extra.forEach(function (nombre) {
                extraContainer.appendChild(crearBoton(nombre));
            });

            toggle.addEventListener('click', function () {
                var expandido = toggle.getAttribute('aria-expanded') === 'true';
                var nuevoExpandido = !expandido;
                var clave = nuevoExpandido ? 'text_menu_show_less' : 'text_menu_show_more';

                toggle.setAttribute('aria-expanded', String(nuevoExpandido));
                extraContainer.style.display = nuevoExpandido ? 'flex' : 'none';
                toggle.className = 'boton-entidad boton-mostrar-mas ' + clave;
                toggle.textContent = textoTraducido(
                    clave,
                    nuevoExpandido ? 'Mostrar menos' : 'Mostrar más'
                );
                if (typeof window.setLang === 'function') window.setLang();
            });

            contenedor.appendChild(toggle);
            contenedor.appendChild(extraContainer);
        }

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

    var api = {
        registrar: registrar,
        nombres: nombres,
        obtener: obtener,
        cargarEstructura: cargarEstructura,
        obtenerEstructura: obtenerEstructura,
        cargarClase: cargarClase,
        cargarTests: cargarTests,
        cargarDesdeIndice: cargarDesdeIndice,
        construirBotones: construirBotones,
        abrirDocumentacion: abrirDocumentacion
    };

    entorno.RegistroEntidades = api;

    // Compatibilidad con CommonJS/bun para pruebas
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
