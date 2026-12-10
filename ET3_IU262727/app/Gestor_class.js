/**
 * Gestor_class.js — instancia la entidad seleccionada desde el menú dinámico.
 * Usa el RegistroEntidades si está disponible; si no, resuelve el binding
 * global (window/globalThis) y, como último recurso, eval directo.
 *
 * @param {string} nombreEntidad Nombre de la clase de entidad a instanciar
 * @returns {object|null} instancia de la entidad o null si la clase no existe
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
            return new entorno.General_Entity_Class(estructura);
        }
    }
    if (typeof ClaseEntidad !== 'function') {
        return null;
    }

    return new ClaseEntidad();
}
