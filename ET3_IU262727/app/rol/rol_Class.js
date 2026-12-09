/**
 * Entidad 'rol' (Semana 5 / ET3).
 * Solo declara su esquema; hereda TODO de General_Entity_Class (AbstractEntidad + EntityHelper):
 * validaciones por campo/acción (incl. `personalized` por flag), submit, formularios, tabla.
 * No hace falta reescribir lo que extiende.
 */
class rol extends General_Entity_Class {
    /** @param {string} [esTest='no'] Pasar 'test' para saltar el SEARCH inicial. */
    constructor(esTest = 'no') {
        super(
            'rol',          // nombreentidad
[
            { 
                name: 'id_rol', 
                label: 'ID Rol', 
                type: 'text', 
                isPK: true,
                rules: { 
                    ADD: { min_size: 1, max_size: 11, format: '^[0-9]+$' }, 
                    EDIT: { min_size: 1, max_size: 11, format: '^[0-9]+$' }, 
                    SEARCH: { max_size: 11, format: '^[0-9]+$' } 
                } 
            },
            { 
                name: 'rol_name', 
                label: 'Nombre Rol', 
                type: 'text', 
                rules: { 
                    ADD: { min_size: 5, max_size: 48, format: '^[a-zA-Z]+$' }, 
                    EDIT: { min_size: 5, max_size: 48, format: '^[a-zA-Z]+$' }, 
                    SEARCH: { max_size: 48, format: '^[a-zA-Z]+$' } 
                } 
            },
            { 
                name: 'rol_description', 
                label: 'Descripcion Rol', 
                type: 'textarea', 
                rules: { 
                    ADD: { min_size: 5, max_size: 200, format: '^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s\\.,;:\\?!\\-]+$' }, 
                    EDIT: { min_size: 5, max_size: 200, format: '^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s\\.,;:\\?!\\-]+$' }, 
                    SEARCH: { max_size: 200 } 
                } 
            }
        ],             // fields (estructura base entidad_estructura.js; flag 'personalized' activa validación propia)
            ['id_rol', 'rol_name', 'rol_description'],     // columnasamostrar
            [],                         // mostrarespecial
            esTest                      // 'test' para saltar el SEARCH inicial
        );
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('rol', rol);
else entornoRegistro.rol = rol;
