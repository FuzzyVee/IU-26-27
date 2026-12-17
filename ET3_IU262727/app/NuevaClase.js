// Panel de creación de clases nuevas en tiempo real (botón "+ Nueva clase").

/**
 * Editores CodeMirror activos por pestaña (estructura/clase).
 * @type {Object<string, Object|null>}
 * @ignore
 */
let nuevaClaseEditores = { estructura: null, clase: null };

/**
 * Ficheros generados para la entidad nueva.
 * @type {Array<{nombre: string, codigo: string, clave: string}>}
 * @ignore
 */
let nuevaClaseFicheros = [];

/**
 * Pestaña activa del editor.
 * @type {string}
 * @ignore
 */
let nuevaClasePestana = 'estructura';

/**
 * Abre el panel del editor para crear una nueva clase.
 * @returns {Array<{nombre: string, codigo: string}>} Ficheros generados.
 */
function mostrarApiNuevaClase() {
    const entidad = window.entidad;
    const sugerido = (entidad && entidad.nombreentidad ? entidad.nombreentidad + '_nueva' : 'mi_entidad');
    // El código de partida se genera a partir de la estructura de la entidad actual.
    const ficheros = (typeof General_Entity_Class !== 'undefined')
        ? General_Entity_Class.generarFicherosNuevaClase(
            entidad ? entidad.nombreentidad : 'entidad', sugerido, entidad ? entidad.fields : null)
        : [];
    nuevaClaseFicheros = ficheros.map((fichero) => ({
        ...fichero,
        clave: fichero.nombre.startsWith('estructura_') ? 'estructura' : 'clase'
    }));

    let modal = document.getElementById('nueva_clase_modal');
    if (!modal) {
        modal = document.createElement('section');
        modal.id = 'nueva_clase_modal';
        modal.className = 'div_IU_form bordeado nueva-clase-modal';
        document.body.appendChild(modal);
    }

    // Si ya había editores CodeMirror, se destruyen antes de recrearlos.
    Object.keys(nuevaClaseEditores).forEach((clave) => {
        if (nuevaClaseEditores[clave]) {
            nuevaClaseEditores[clave].toTextArea();
            nuevaClaseEditores[clave] = null;
        }
    });

    const nombreEstructura = nuevaClaseFicheros[0] ? nuevaClaseFicheros[0].nombre : '';
    const nombreClase = nuevaClaseFicheros[1] ? nuevaClaseFicheros[1].nombre : '';

    modal.innerHTML = `
        <div class="form-dialog nueva-clase-dialog">
            <button type="button" class="modal-close" aria-label="Cerrar" onclick="cerrarNuevaClase()">×</button>
            <h2 class="nueva-clase-title">+ Crear nueva clase — API</h2>
            <div class="nueva-clase-tabs" role="tablist">
                <button type="button" role="tab" class="nueva-clase-tab activa" data-tab="estructura" aria-selected="true">${nombreEstructura}</button>
                <button type="button" role="tab" class="nueva-clase-tab" data-tab="clase" aria-selected="false">${nombreClase}</button>
            </div>
            <div class="nueva-clase-panel" data-panel="estructura">
                <textarea id="nueva_clase_codigo_estructura" class="nueva-clase-codigo" spellcheck="false" wrap="soft"></textarea>
            </div>
            <div class="nueva-clase-panel" data-panel="clase" style="display:none">
                <textarea id="nueva_clase_codigo_clase" class="nueva-clase-codigo" spellcheck="false" wrap="soft"></textarea>
            </div>
            <p class="nueva-clase-editor-ayuda">JavaScript · Ctrl+Espacio para autocompletar · Sangría y paréntesis automáticos · Cada pestaña es un fichero</p>
            <div class="form-actions">
                <button type="button" class="secondary-action" onclick="cerrarNuevaClase()">Cancelar / Salir</button>
                <button type="button" onclick="descargarNuevaClase()">Descargar ficheros .js</button>
                <button type="button" onclick="cargarClaseRealtime()">Cargar en tiempo real</button>
            </div>
            <p id="nueva_clase_resultado" class="nueva-clase-resultado"></p>
        </div>`;

    modal.style.display = 'block';
    const estructuraTextarea = document.getElementById('nueva_clase_codigo_estructura');
    const claseTextarea = document.getElementById('nueva_clase_codigo_clase');
    if (estructuraTextarea) estructuraTextarea.value = nuevaClaseFicheros[0] ? nuevaClaseFicheros[0].codigo : '';
    if (claseTextarea) claseTextarea.value = nuevaClaseFicheros[1] ? nuevaClaseFicheros[1].codigo : '';

    modal.querySelectorAll('.nueva-clase-tab').forEach((boton) => {
        boton.addEventListener('click', () => activarPestanaNuevaClase(boton.getAttribute('data-tab')));
    });

    nuevaClaseEditores = {
        estructura: crearEditorNuevaClase('nueva_clase_codigo_estructura'),
        clase: crearEditorNuevaClase('nueva_clase_codigo_clase')
    };

    if (!window.CodeMirror) {
        document.getElementById('nueva_clase_resultado').textContent =
            'CodeMirror no está disponible; puedes editar el código en los campos de texto.';
    }
    activarPestanaNuevaClase('estructura');

    return nuevaClaseFicheros.map(({ nombre, codigo }) => ({ nombre, codigo }));
}

/**
 * Crea un editor CodeMirror sobre un textarea.
 * @param {string} idTextarea Id del textarea.
 * @returns {Object|null} Editor creado, o null si no hay CodeMirror.
 */
function crearEditorNuevaClase(idTextarea) {
    const textarea = document.getElementById(idTextarea);
    if (!textarea || !window.CodeMirror) return null;

    const editor = window.CodeMirror.fromTextArea(textarea, {
        mode: 'javascript',
        theme: 'et3',
        lineNumbers: true,
        lineWrapping: true,
        indentUnit: 4,
        tabSize: 4,
        indentWithTabs: false,
        matchBrackets: true,
        autoCloseBrackets: true,
        scrollbarStyle: 'null',
        extraKeys: {
            'Ctrl-Space': 'autocomplete',
            'Cmd-Space': 'autocomplete',
            Tab: function (ed) {
                if (ed.somethingSelected()) ed.indentSelection('add');
                else ed.replaceSelection('    ', 'end');
            }
        },
        hintOptions: { completeSingle: false }
    });
    editor.refresh();
    return editor;
}

/**
 * Activa una pestaña (estructura o clase) y enfoca su editor.
 * @param {string} pestana 'estructura' o 'clase'.
 * @returns {void}
 */
function activarPestanaNuevaClase(pestana) {
    nuevaClasePestana = pestana;
    const modal = document.getElementById('nueva_clase_modal');
    if (!modal) return;

    modal.querySelectorAll('.nueva-clase-tab').forEach((boton) => {
        const activa = boton.getAttribute('data-tab') === pestana;
        boton.classList.toggle('activa', activa);
        boton.setAttribute('aria-selected', String(activa));
    });
    modal.querySelectorAll('.nueva-clase-panel').forEach((panel) => {
        panel.style.display = panel.getAttribute('data-panel') === pestana ? '' : 'none';
    });

    const editor = nuevaClaseEditores[pestana];
    if (editor) {
        editor.refresh();
        editor.focus();
    }
}

/**
 * Recupera el código de una pestaña (CodeMirror o textarea).
 * @param {string} [pestana] Pestaña; por defecto la activa.
 * @returns {string} Código actual.
 */
function obtenerCodigoNuevaClase(pestana = nuevaClasePestana) {
    const editor = nuevaClaseEditores[pestana];
    if (editor) return editor.getValue();
    const textarea = document.getElementById(`nueva_clase_codigo_${pestana}`);
    return textarea ? textarea.value : '';
}

/**
 * Recupera los dos ficheros con el contenido actual de sus pestañas.
 * @returns {Array<{nombre: string, codigo: string}>} Ficheros actuales.
 */
function obtenerFicherosNuevaClase() {
    return nuevaClaseFicheros.map((fichero) => ({
        nombre: fichero.nombre,
        codigo: obtenerCodigoNuevaClase(fichero.clave)
    }));
}

/**
 * Extrae el nombre de la clase declarada en el código.
 * @param {string} codigo Código JavaScript.
 * @returns {string|null} Nombre de la clase, o null si no se encuentra.
 */
function obtenerNombreClase(codigo) {
    const coincidencia = codigo.match(/^\s*class\s+([A-Za-z_$][\w$]*)\b/m);
    return coincidencia ? coincidencia[1] : null;
}

/**
 * Extrae el nombre de la estructura declarada en el c�digo.
 * @param {string} codigo C�digo JavaScript.
 * @returns {string|null} Nombre de la estructura, o null si no se encuentra.
 */
function obtenerNombreEstructura(codigo) {
    const coincidencia = codigo.match(/^\s*(?:const|let|var)\s+(estructura_[A-Za-z_$][\w$]*)\b/m);
    return coincidencia ? coincidencia[1] : null;
}

/**
 * Oculta el panel de creación de clases.
 * @returns {void}
 */
function cerrarNuevaClase() {
    const m = document.getElementById('nueva_clase_modal');
    if (m) m.style.display = 'none';
}

/**
 * Descarga cada pestaña como un fichero .js independiente.
 * @returns {void}
 */
function descargarNuevaClase() {
    const ficheros = obtenerFicherosNuevaClase();
    const salida = document.getElementById('nueva_clase_resultado');
    if (ficheros.length === 0) {
        if (salida) salida.textContent = 'No hay ficheros que descargar.';
        return;
    }
    if (salida) salida.textContent = '';
    ficheros.forEach((fichero) => {
        const blob = new Blob([fichero.codigo], { type: 'text/javascript' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = fichero.nombre;
        a.click();
        URL.revokeObjectURL(a.href);
    });
}

/**
 * Carga la clase en tiempo real y la registra en el menú dinámico.
 *
 * No hace falta WebAssembly: una clase JS se evalúa con `new Function` y se
 * registra en `RegistroEntidades` (WASM no puede definir clases ni registrar
 * constructores JS).
 * @returns {Function|null} Clase registrada, o null si hay un error.
 */
function cargarClaseRealtime() {
    const ficheros = obtenerFicherosNuevaClase();
    const codigo = ficheros.map((fichero) => fichero.codigo).join('\n');
    const salida = document.getElementById('nueva_clase_resultado');
    const nombre = obtenerNombreClase(codigo);
    if (!nombre) {
        if (salida) salida.textContent = 'No se encontró una declaración de clase válida en el código.';
        return null;
    }
    if (salida) salida.textContent = '';
    try {
        // La estructura se registra en memoria y se expone como global para
        // que la clase pueda instanciarse aunque el const no coincida con el
        // nombre esperado (el constructor hace super(estructura_<entidad>)).
        const codigoEstructura = ficheros
            .filter((fichero) => fichero.nombre.startsWith('estructura_'))
            .map((fichero) => fichero.codigo)
            .join('\n');
        const nombreEstructura = obtenerNombreEstructura(codigoEstructura) || ('estructura_' + nombre);
        let estructura = null;
        if (codigoEstructura.trim()) {
            const fnEstructura = new Function(codigoEstructura + '\n;return (typeof ' + nombreEstructura + ' !== "undefined") ? ' + nombreEstructura + ' : (typeof estructura_' + nombre + ' !== "undefined" ? estructura_' + nombre + ' : null);');
            estructura = fnEstructura();
        }
        const nombreEstructuraEsperado = 'estructura_' + nombre;
        if (estructura) {
            window[nombreEstructuraEsperado] = estructura;
            if (nombreEstructura) window[nombreEstructura] = estructura;
            if (window.RegistroEntidades && typeof window.RegistroEntidades.registrarEstructura === 'function') {
                window.RegistroEntidades.registrarEstructura(nombre, estructura);
            }
        }

        const fn = new Function(codigo + '\n;return ' + nombre + ';');
        const Clase = fn();
        if (typeof Clase !== 'function') throw new Error('No se encontró la clase ' + nombre);
        if (window.RegistroEntidades) window.RegistroEntidades.registrar(nombre, Clase);
        else window[nombre] = Clase;
        if (window.RegistroEntidades) window.RegistroEntidades.construirBotones('botones_entidades');
        if (salida) salida.textContent = 'Clase "' + nombre + '" cargada y registrada en tiempo real.';
        cerrarNuevaClase();
        return Clase;
    } catch (e) {
        if (salida) salida.textContent = 'Error: ' + e.message;
        return null;
    }
}

// Escape cierra el panel de Nueva Clase aunque no haya entidad seleccionada.
if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('keydown', function (event) {
        if (event.key !== 'Escape' && event.keyCode !== 27) return;
        const modal = document.getElementById('nueva_clase_modal');
        if (modal && modal.style.display !== 'none') {
            cerrarNuevaClase();
            event.preventDefault();
        }
    });
}

if (typeof window !== 'undefined') {
    window.mostrarApiNuevaClase = mostrarApiNuevaClase;
    window.cerrarNuevaClase = cerrarNuevaClase;
    window.descargarNuevaClase = descargarNuevaClase;
    window.cargarClaseRealtime = cargarClaseRealtime;
}
