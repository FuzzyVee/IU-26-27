/**
 * Entidad 'accion'.
 * @memberof accion
 */

const estructura_accion = {
    entity: "accion",
    attributes: {
        id_accion: {
            html: { tag: "input", label: "ID Accion", type: "text" },
            db: { is_pk: true, type: ["int"], is_null: { ADD: false, EDIT: false, SEARCH: true } },
            rules: {
                validations: {
                    ADD: { min_size: [1], max_size: [11], exp_reg: ["^[0-9]+$"] },
                    EDIT: { min_size: [1], max_size: [11], exp_reg: ["^[0-9]+$"] },
                    SEARCH: { max_size: [11], exp_reg: ["^[0-9]+$"] }
                }
            }
        },
        nombre_accion: {
            html: { tag: "input", label: "Nombre Accion", type: "text" },
            db: { type: ["string"], is_null: { ADD: false, EDIT: false, SEARCH: true } },
            rules: {
                validations: {
                    ADD: { min_size: [5], max_size: [48], exp_reg: ["^[a-zA-ZñÑáéíóúÁÉÍÓÚ]+$"] },
                    EDIT: { min_size: [5], max_size: [48], exp_reg: ["^[a-zA-ZñÑáéíóúÁÉÍÓÚ]+$"] },
                    SEARCH: { max_size: [48], exp_reg: ["^[a-zA-ZñÑáéíóúÁÉÍÓÚ]+$"] }
                }
            }
        },
        descrip_accion: {
            html: { tag: "textarea", label: "Descripcion Accion" },
            db: { type: ["string"], is_null: { ADD: false, EDIT: false, SEARCH: true } },
            rules: {
                validations: {
                    ADD: { min_size: [5], max_size: [200], exp_reg: ["^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s\\.,;:\\?!\\-]+$"] },
                    EDIT: { min_size: [5], max_size: [200], exp_reg: ["^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s\\.,;:\\?!\\-]+$"] },
                    SEARCH: { max_size: [200], exp_reg: ["^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s\\.,;:\\?!\\-]+$"] }
                }
            }
        }
    },
    columnasamostrar: ["id_accion", "nombre_accion", "descrip_accion"],
    mostrarespecial: []
};
