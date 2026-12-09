/**
 * Entidad 'rolaccionfuncionalidad' (Semana 5 / ET3).
 * Solo declara su esquema; hereda TODO de General_Entity_Class (AbstractEntidad + EntityHelper):
 * validaciones por campo/acción (incl. `personalized` por flag), submit, formularios, tabla.
 * No hace falta reescribir lo que extiende.
 */
class rolaccionfuncionalidad extends General_Entity_Class {
    /** @param {string} [esTest='no'] Pasar 'test' para saltar el SEARCH inicial. */
    constructor(esTest = 'no') {
        super(
            'rolaccionfuncionalidad',          // nombreentidad
[
            {
                name: 'id_funcionalidad',
                label: 'ID Funcionalidad',
                type: 'select',
                isFK: true,
                referenceEntity: 'funcionalidad',
                optionLabel: 'nombre_funcionalidad',
                options: [],
                rules: {
                    ADD: { min_size: 1, max_size: 9 },
                    EDIT: { min_size: 1, max_size: 9 },
                    SEARCH: { max_size: 9 },
                }
            },
            {
                name: 'id_accion',
                label: 'ID Accion',
                type: 'select',
                isFK: true,
                referenceEntity: 'accion',
                optionLabel: 'nombre_accion',
                options: [],
                rules: {
                    ADD: { min_size: 1, max_size: 9 },
                    EDIT: { min_size: 1, max_size: 9 },
                    SEARCH: { max_size: 9 },
                }
            },
            {
                name: 'id_rol',
                label: 'ID Rol',
                type: 'select',
                isFK: true,
                referenceEntity: 'rol',
                optionLabel: 'rol_name',
                options: [],
                rules: {
                    ADD: { min_size: 1, max_size: 9 },
                    EDIT: { min_size: 1, max_size: 9 },
                    SEARCH: { max_size: 9 },
                }
            }
        ],             // fields (estructura base entidad_estructura.js; flag 'personalized' activa validación propia)
            ['id_funcionalidad', 'id_accion', 'id_rol'],     // columnasamostrar
            [],                         // mostrarespecial
            esTest                      // 'test' para saltar el SEARCH inicial
        );
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('rolaccionfuncionalidad', rolaccionfuncionalidad);
else entornoRegistro.rolaccionfuncionalidad = rolaccionfuncionalidad;
