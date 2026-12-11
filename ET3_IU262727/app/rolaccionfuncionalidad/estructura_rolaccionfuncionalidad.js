/**
 * Entidad 'rolaccionfuncionalidad'.
 * @memberof rolaccionfuncionalidad
 */

const estructura_rolaccionfuncionalidad = {
    entity: "rolaccionfuncionalidad",
    // Matriz especifica declarada por la propia clase (el motor no hardcodea
    // nombres de entidad): filas/columnas/rol por reference_entity de cada FK.
    matrizRelacion: { tipo: "asignacion-rol", filas: "funcionalidad", columnas: "accion", rol: "rol" },
    attributes: {
        id_funcionalidad: {
            html: { tag: "select", label: "ID Funcionalidad", options: [] },
            db: {
                is_fk: true,
                reference_entity: "funcionalidad",
                option_label: "nombre_funcionalidad",
                type: ["int"],
                is_null: { ADD: false, EDIT: false, SEARCH: true }
            },
            rules: {
                validations: {
                    ADD: { min_size: [1], max_size: [9] },
                    EDIT: { min_size: [1], max_size: [9] },
                    SEARCH: { max_size: [9] }
                }
            }
        },
        id_accion: {
            html: { tag: "select", label: "ID Accion", options: [] },
            db: {
                is_fk: true,
                reference_entity: "accion",
                option_label: "nombre_accion",
                type: ["int"],
                is_null: { ADD: false, EDIT: false, SEARCH: true }
            },
            rules: {
                validations: {
                    ADD: { min_size: [1], max_size: [9] },
                    EDIT: { min_size: [1], max_size: [9] },
                    SEARCH: { max_size: [9] }
                }
            }
        },
        id_rol: {
            html: { tag: "select", label: "ID Rol", options: [] },
            db: {
                is_fk: true,
                reference_entity: "rol",
                option_label: "rol_name",
                type: ["int"],
                is_null: { ADD: false, EDIT: false, SEARCH: true }
            },
            rules: {
                validations: {
                    ADD: { min_size: [1], max_size: [9] },
                    EDIT: { min_size: [1], max_size: [9] },
                    SEARCH: { max_size: [9] }
                }
            }
        }
    },
    columnasamostrar: ["id_funcionalidad", "id_accion", "id_rol"],
};
