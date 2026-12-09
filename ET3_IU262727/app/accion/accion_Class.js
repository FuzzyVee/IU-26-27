/**
 * Entidad 'accion' (Semana 5 / ET3).
 * Solo declara su esquema; hereda TODO de General_Entity_Class (AbstractEntidad + EntityHelper):
 * validaciones por campo/acción (incl. `personalized` por flag), submit, formularios, tabla.
 * No hace falta reescribir lo que extiende.
 */
class accion extends General_Entity_Class {
    /** @param {string} [esTest='no'] Pasar 'test' para saltar el SEARCH inicial. */
    constructor(esTest = 'no') {
        super(
            'accion',          // nombreentidad
[
            { name: 'id_accion', label: 'ID Accion', type: 'text', isPK: true, rules: { ADD: { min_size: 1, max_size: 11, format: '^[0-9]+$' }, EDIT: { min_size: 1, max_size: 11, format: '^[0-9]+$' }, SEARCH: { max_size: 11, format: '^[0-9]+$' } } },
            { name: 'nombre_accion', label: 'Nombre Accion', type: 'text', rules: { ADD: { min_size: 5, max_size: 48, format: '^[a-zA-ZñÑáéíóúÁÉÍÓÚ]+$' }, EDIT: { min_size: 5, max_size: 48, format: '^[a-zA-ZñÑáéíóúÁÉÍÓÚ]+$' }, SEARCH: { max_size: 48, format: '^[a-zA-ZñÑáéíóúÁÉÍÓÚ]+$' } } },
            { name: 'descrip_accion', label: 'Descripcion Accion', type: 'textarea', rules: { ADD: { min_size: 5, max_size: 200, format: '^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s\\.,;:\\?!\\-]+$' }, EDIT: { min_size: 5, max_size: 200, format: '^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s\\.,;:\\?!\\-]+$' }, SEARCH: { max_size: 200, format: '^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s\\.,;:\\?!\\-]+$'  } } }
        ],             // fields (estructura base entidad_estructura.js; flag 'personalized' activa validación propia)
            ['id_accion', 'nombre_accion', 'descrip_accion'],     // columnasamostrar
            [],                         // mostrarespecial
            esTest                      // 'test' para saltar el SEARCH inicial
        );
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('accion', accion);
else entornoRegistro.accion = accion;
