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

    var entorno = (typeof window !== 'undefined') ? window : globalThis;
    if (!entorno[REGISTRO_KEY]) entorno[REGISTRO_KEY] = {};

    var registro = entorno[REGISTRO_KEY];

    /**
     * Registra una clase de entidad. La clase debe tener un constructor
     * y cumplir la estructura base de entidad_estructura.js.
     * @param {string} nombre Nombre de la clase
     * @param {Function} Clase Constructor de la entidad
     */
    function registrar(nombre, Clase) {
        if (typeof nombre === 'string' && typeof Clase === 'function' &&
            /^[A-Za-z_$][\w$]*$/.test(nombre)) {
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

    /**
     * Carga dinámicamente el script de una clase si aún no está cargado.
     * Convención: app/<nombre>/<nombre>_Class.js, o un archivo explícito.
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
        return new Promise(function (resolve) {
            var script = document.createElement('script');
            script.src = src;
            script.onload = function () { resolve(!!obtener(nombre)); };
            script.onerror = function () { resolve(false); };
            document.head.appendChild(script);
        });
    }

    /**
     * Descubre y carga TODAS las clases de entidad listadas en el índice
     * generado por generar_indice.js, sin editar index.html.
     * @returns {Promise<string[]>} Nombres de entidades disponibles.
     */
    function cargarDesdeIndice() {
        var indice = entorno.INDICE_ENTIDADES;

        function seguir(datos) {
            if (!datos) return Promise.resolve(nombres());
            var lista = datos.entidades || [];
            var archivos = datos.archivos || {};
            var chain = Promise.resolve();
            lista.forEach(function (nombre) {
                chain = chain.then(function () { return cargarClase(nombre, archivos[nombre]); });
            });
            return chain.then(function () {
                construirBotones('botones_entidades');
                return nombres();
            });
        }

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
        nombres().forEach(function (nombre) {
            var boton = document.createElement('button');
            boton.type = 'button';
            boton.className = 'boton-entidad text_menu_' + nombre;
            boton.textContent = nombre.replace(/_/g, ' ');
            boton.setAttribute('onclick', 'seleccionarEntidad("' + nombre + '");');
            contenedor.appendChild(boton);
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

    var api = {
        registrar: registrar,
        nombres: nombres,
        obtener: obtener,
        cargarClase: cargarClase,
        cargarDesdeIndice: cargarDesdeIndice,
        construirBotones: construirBotones
    };

    entorno.RegistroEntidades = api;

    // Compatibilidad con CommonJS/bun para pruebas
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
