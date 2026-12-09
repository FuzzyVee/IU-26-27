/**
 * NuevaClase.js — botón "+" (como el de las tablas) que muestra, estilo API,
 * el código de una nueva clase para esta entidad, con explicación.
 * Incluye carga de la clase EN TIEMPO REAL (no requiere WebAssembly).
 */

/** Abre el panel con el código + explicación para crear una nueva clase. */
function mostrarApiNuevaClase() {
    const entidad = window.entidad;
    const sugerido = (entidad && entidad.nombreentidad ? entidad.nombreentidad + '_nueva' : 'mi_entidad');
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

    modal.innerHTML = `
        <div class="form-dialog nueva-clase-dialog">
            <button type="button" class="modal-close" aria-label="Cerrar" onclick="cerrarNuevaClase()">×</button>
            <h2 class="class_titulo_form">+ Crear nueva clase — API</h2>
            <p class="nueva-clase-explicacion">
                Copia este código como <code>app/&lt;nombre&gt;/&lt;nombre&gt;_Class.js</code>.
                No necesitas tocar <code>index.html</code> ni reescribir lo que extiende:
                <code>generar_indice.js</code> reindexa, o <code>RegistroEntidades.cargarClase()</code> lo carga.
                La clase cumple la estructura base de <code>entidad_estructura.js</code>.
                Las validaciones propias se activan con la flag <code>personalized</code> (no por nombre).
            </p>
            <textarea id="nueva_clase_codigo" class="nueva-clase-codigo" spellcheck="false"></textarea>
            <input id="nueva_clase_nombre" type="text" value="${sugerido}" placeholder="nombre de la nueva clase">
            <div class="form-actions">
                <button type="button" class="secondary-action" onclick="cerrarNuevaClase()">Cancelar / Salir</button>
                <button type="button" onclick="descargarNuevaClase()">Descargar .js</button>
                <button type="button" onclick="cargarClaseRealtime()">Cargar en tiempo real</button>
            </div>
            <p id="nueva_clase_resultado" class="nueva-clase-resultado"></p>
        </div>`;

    document.getElementById('nueva_clase_codigo').value = codigo;
    modal.style.display = 'block';
    return codigo;
}

function cerrarNuevaClase() {
    const m = document.getElementById('nueva_clase_modal');
    if (m) m.style.display = 'none';
}

function descargarNuevaClase() {
    const codigo = document.getElementById('nueva_clase_codigo').value;
    const nombre = (document.getElementById('nueva_clase_nombre').value || 'mi_entidad').replace(/[^A-Za-z0-9_]/g, '_');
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
function cargarClaseRealtime() {
    const codigo = document.getElementById('nueva_clase_codigo').value;
    const nombre = (document.getElementById('nueva_clase_nombre').value || 'mi_entidad').replace(/[^A-Za-z0-9_]/g, '_');
    const salida = document.getElementById('nueva_clase_resultado');
    try {
        const fn = new Function(codigo + '\n;return ' + nombre + ';');
        const Clase = fn();
        if (typeof Clase !== 'function') throw new Error('No se encontró la clase ' + nombre);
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

if (typeof window !== 'undefined') {
    window.mostrarApiNuevaClase = mostrarApiNuevaClase;
    window.cerrarNuevaClase = cerrarNuevaClase;
    window.descargarNuevaClase = descargarNuevaClase;
    window.cargarClaseRealtime = cargarClaseRealtime;
}
