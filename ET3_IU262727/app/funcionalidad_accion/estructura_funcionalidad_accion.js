/**
 * Entidad 'funcionalidad_accion'.
 * @memberof funcionalidad_accion
 */

const estructura_funcionalidad_accion = {
    entity: "funcionalidad_accion",
    // Matriz especifica declarada por la propia clase (el motor no hardcodea
    // nombres de entidad): filas/columnas por reference_entity de cada FK.
    matrizRelacion: { tipo: "asignacion", filas: "funcionalidad", columnas: "accion" },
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
                    ADD: { min_size: [1], max_size: [11], exp_reg: ["^[0-9]+$"] },
                    EDIT: { min_size: [1], max_size: [11], exp_reg: ["^[0-9]+$"] },
                    SEARCH: { max_size: [11], exp_reg: ["^[0-9]+$"] }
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
                    ADD: { min_size: [1], max_size: [11], exp_reg: ["^[0-9]+$"] },
                    EDIT: { min_size: [1], max_size: [11], exp_reg: ["^[0-9]+$"] },
                    SEARCH: { max_size: [11], exp_reg: ["^[0-9]+$"] }
                }
            }
        }
    },
    columnasamostrar: ["id_funcionalidad", "id_accion"],
};
