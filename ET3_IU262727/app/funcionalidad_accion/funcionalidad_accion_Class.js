/**
 * Entidad 'funcionalidad_accion' (Semana 5 / ET3).
 * Solo declara su esquema; hereda TODO de General_Entity_Class (AbstractEntidad + EntityHelper):
 * validaciones por campo/acción (incl. `personalized` por flag), submit, formularios, tabla.
 * No hace falta reescribir lo que extiende.
 */
class funcionalidad_accion extends General_Entity_Class {
    /** @param {string} [esTest='no'] Pasar 'test' para saltar el SEARCH inicial. */
    constructor(esTest = 'no') {
        // Regla común para las claves foráneas numéricas.
        const idRule = {
            ADD: { min_size: 1, max_size: 11, format: '^[0-9]+$' },
            EDIT: { min_size: 1, max_size: 11, format: '^[0-9]+$' },
            SEARCH: { max_size: 11, format: '^[0-9]+$' }
        };

        super(
            'funcionalidad_accion',          // nombreentidad
            [
                { name: 'id_funcionalidad', label: 'ID Funcionalidad', type: 'select', isFK: true, referenceEntity: 'funcionalidad', optionLabel: 'nombre_funcionalidad', options: [], rules: idRule },
                { name: 'id_accion', label: 'ID Accion', type: 'select', isFK: true, referenceEntity: 'accion', optionLabel: 'nombre_accion', options: [], rules: idRule }
            ],             // fields (estructura base entidad_estructura.js; flag 'personalized' activa validación propia)
            ['id_funcionalidad', 'id_accion'],     // columnasamostrar
            [],                         // mostrarespecial
            esTest                      // 'test' para saltar el SEARCH inicial
        );
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('funcionalidad_accion', funcionalidad_accion);
else entornoRegistro.funcionalidad_accion = funcionalidad_accion;
