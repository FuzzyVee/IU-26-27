// Panel de creación de clases nuevas en tiempo real (botón "+ Nueva clase").

/**
 * Editor CodeMirror activo, si existe.
 * @type {Object|null}
 * @ignore
 */
let nuevaClaseEditor = null;

/**
 * Abre el panel del editor para crear una nueva clase.
 * @returns {string} Código inicial generado para la entidad actual.
 */
function mostrarApiNuevaClase() {
    const entidad = window.entidad;
    const sugerido = (entidad && entidad.nombreentidad ? entidad.nombreentidad + '_nueva' : 'mi_entidad');
    // El código de partida se genera a partir de la estructura de la entidad actual.
    const codigo = (typeof General_Entity_Class !== 'undefined')
        ? General_Entity_Class.generarCodigoNuevaClase(
            entidad ? entidad.nombreentidad : 'entidad', sugerido, entidad ? entidad.fields : null)
        : '/* No se encontró General_Entity_Class */';

    let modal = document.getElementById('nueva_clase_modal');
    if (!modal) {
        modal = document.createElement('section');
        modal.id = 'nueva_clase_modal';
        modal.className = 'div_IU_form bordeado nueva-clase-modal';
        document.body.appendChild(modal);
    }

    // Si ya había un editor CodeMirror, se destruye antes de recrearlo.
    if (nuevaClaseEditor) {
        nuevaClaseEditor.toTextArea();
        nuevaClaseEditor = null;
    }

    modal.innerHTML = `
        <div class="form-dialog nueva-clase-dialog">
            <button type="button" class="modal-close" aria-label="Cerrar" onclick="cerrarNuevaClase()">×</button>
            <h2 class="nueva-clase-title">+ Crear nueva clase — API</h2>
            <textarea id="nueva_clase_codigo" class="nueva-clase-codigo" spellcheck="false" wrap="soft"></textarea>
            <p class="nueva-clase-editor-ayuda">JavaScript · Ctrl+Espacio para autocompletar · Sangría y paréntesis automáticos</p>
            <div class="form-actions">
                <button type="button" class="secondary-action" onclick="cerrarNuevaClase()">Cancelar / Salir</button>
                <button type="button" onclick="descargarNuevaClase()">Descargar .js</button>
                <button type="button" onclick="cargarClaseRealtime()">Cargar en tiempo real</button>
            </div>
            <p id="nueva_clase_resultado" class="nueva-clase-resultado"></p>
        </div>`;

    modal.style.display = 'block';
    const textarea = document.getElementById('nueva_clase_codigo');
    textarea.value = codigo;

    if (window.CodeMirror) {
        nuevaClaseEditor = window.CodeMirror.fromTextArea(textarea, {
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
                Tab: function (editor) {
                    if (editor.somethingSelected()) editor.indentSelection('add');
                    else editor.replaceSelection('    ', 'end');
                }
            },
            hintOptions: { completeSingle: false }
        });
        nuevaClaseEditor.refresh();
        nuevaClaseEditor.focus();
    } else {
        document.getElementById('nueva_clase_resultado').textContent =
            'CodeMirror no está disponible; puedes editar el código en el campo de texto.';
    }

    return codigo;
}

/**
 * Recupera el código del editor (CodeMirror o textarea).
 * @returns {string} Código actual.
 */
function obtenerCodigoNuevaClase() {
    const textarea = document.getElementById('nueva_clase_codigo');
    return nuevaClaseEditor ? nuevaClaseEditor.getValue() : (textarea ? textarea.value : '');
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
 * Oculta el panel de creación de clases.
 * @returns {void}
 */
function cerrarNuevaClase() {
    const m = document.getElementById('nueva_clase_modal');
    if (m) m.style.display = 'none';
}

/**
 * Descarga el código actual como un fichero <nombre>_Class.js.
 * @returns {void}
 */
function descargarNuevaClase() {
    const codigo = obtenerCodigoNuevaClase();
    const nombre = obtenerNombreClase(codigo);
    const salida = document.getElementById('nueva_clase_resultado');
    if (!nombre) {
        if (salida) salida.textContent = 'No se encontró una declaración de clase válida en el código.';
        return;
    }
    if (salida) salida.textContent = '';
    const blob = new Blob([codigo], { type: 'text/javascript' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = nombre + '_Class.js';
    a.click();
    URL.revokeObjectURL(a.href);
}

/**
 * Carga la clase EN TIEMPO REAL y la registra en el menú dinámico.
 *
 * NOTA WebAssembly: NO hace falta WASM para cargar una clase JS en caliente.
 * Un módulo WASM no puede definir/extender una clase de JavaScript ni registrar
 * un constructor JS; aunque emitieras WASM, necesitarías este mismo puente JS
 * (`new Function` + `RegistroEntidades.registrar`). Por eso se hace en JS puro.
 * (Si una validación propia fuera costosa, una función WASM podría llamarse
 * desde el método `personalize_*`, pero la clase sigue siendo JS.)
 */
/**
 * Carga la clase en tiempo real y la registra en el menú dinámico.
 *
 * No hace falta WebAssembly: una clase JS se evalúa con `new Function` y se
 * registra en `RegistroEntidades`.
 * @returns {Function|null} Clase registrada, o null si hay un error.
 */
function cargarClaseRealtime() {
    const codigo = obtenerCodigoNuevaClase();
    const salida = document.getElementById('nueva_clase_resultado');
    const nombre = obtenerNombreClase(codigo);
    if (!nombre) {
        if (salida) salida.textContent = 'No se encontró una declaración de clase válida en el código.';
        return null;
    }
    if (salida) salida.textContent = '';
    try {
        // La carga en caliente es JS puro: WebAssembly no puede definir
        // clases ni registrar constructores.
        const fn = new Function(codigo + '\n;return ' + nombre + ';');
        const Clase = fn();
        if (typeof Clase !== 'function') throw new Error('No se encontró la clase ' + nombre);
        // Se registra en el menú y se redibujan los botones.
        if (window.RegistroEntidades) window.RegistroEntidades.registrar(nombre, Clase);
        else window[nombre] = Clase;
        if (window.RegistroEntidades) window.RegistroEntidades.construirBotones('botones_entidades');
        if (salida) salida.textContent = 'Clase "' + nombre + '" cargada y registrada en tiempo real.';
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
