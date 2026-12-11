/**
 * Gestor_class.js — instancia la entidad seleccionada desde el menú dinámico.
 * Usa el RegistroEntidades si está disponible; si no, resuelve el binding
 * global (window/globalThis) y, como último recurso, eval directo.
 *
 * @param {string} nombreEntidad Nombre de la clase de entidad a instanciar
 * @returns {object|null} instancia de la entidad o null si la clase no existe
 * @throws {Error} Si la clase existe pero su estructura está mal nombrada o
 *   el constructor falla: el mensaje indica la estructura esperada
 *   (`estructura_<entidad>`) para que se vea el aviso en vez de un fallo mudo.
 */
function Gestor_class(nombreEntidad) {
    // Se valida el nombre antes de usarlo: solo identificadores JS.
    if (typeof nombreEntidad !== 'string' || !/^[A-Za-z_$][\w$]*$/.test(nombreEntidad)) {
        return null;
    }

    var entorno = (typeof window !== 'undefined') ? window : globalThis;
    // Orden de búsqueda: registro, objeto global y, por último, eval directo.
    var ClaseEntidad = entorno.RegistroEntidades && entorno.RegistroEntidades.obtener(nombreEntidad);

    if (typeof ClaseEntidad !== 'function') {
        ClaseEntidad = entorno[nombreEntidad];
    }
    if (typeof ClaseEntidad !== 'function') {
        try {
            ClaseEntidad = eval(nombreEntidad); // bindings globales de "class ..."
        } catch (e) {
            ClaseEntidad = null;
        }
    }
    // Si no hay clase propia, la clase general construye la interfaz a partir
    // de la estructura cargada (funciona para cualquier entidad) :3c
    if (typeof ClaseEntidad !== 'function' && entorno.RegistroEntidades &&
        typeof entorno.RegistroEntidades.obtenerEstructura === 'function' &&
        typeof entorno.General_Entity_Class === 'function') {
        var estructura = entorno.RegistroEntidades.obtenerEstructura(nombreEntidad);
        if (estructura) {
            if (estructura.entity && estructura.entity !== nombreEntidad) {
                throw new Error('La estructura de "' + nombreEntidad + '" esta mal nombrada: ' +
                    'su campo entity es "' + estructura.entity + '" y deberia ser "' + nombreEntidad +
                    '" (const estructura_' + nombreEntidad + ').');
            }
            try {
                return new entorno.General_Entity_Class(estructura);
            } catch (e) {
                throw new Error('No se pudo cargar la entidad "' + nombreEntidad + '": ' + e.message +
                    ' Revisa que la estructura se llame estructura_' + nombreEntidad + '.');
            }
        }
    }
    if (typeof ClaseEntidad !== 'function') {
        return null;
    }

    try {
        return new ClaseEntidad();
    } catch (e) {
        // Caso tipico: el constructor hace super(estructura_<otra>...) o la
        // estructura no esta definida con ese nombre (ReferenceError).
        throw new Error('No se pudo cargar la clase de la entidad "' + nombreEntidad + '": ' + e.message +
            ' Revisa que la estructura se llame estructura_' + nombreEntidad +
            ' y que exista en app/' + nombreEntidad + '/estructura_' + nombreEntidad + '.js.');
    }
}
