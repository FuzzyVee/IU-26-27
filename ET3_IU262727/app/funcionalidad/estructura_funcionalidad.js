/**
 * Entidad 'funcionalidad'.
 * @memberof funcionalidad
 */

const estructura_funcionalidad = {
    entity: "funcionalidad",
    attributes: {
        id_funcionalidad: {
            html: { tag: "input", label: "ID Funcionalidad", type: "text" },
            db: { is_pk: true, type: ["int"], is_null: { ADD: false, EDIT: false, SEARCH: true } },
            rules: {
                validations: {
                    ADD: { min_size: [1], max_size: [11], exp_reg: ["^[0-9]+$"] },
                    EDIT: { min_size: [1], max_size: [11], exp_reg: ["^[0-9]+$"] },
                    SEARCH: { max_size: [11], exp_reg: ["^[0-9]+$"] }
                }
            }
        },
        nombre_funcionalidad: {
            html: { tag: "input", label: "Nombre Funcionalidad", type: "text" },
            db: { type: ["string"], is_null: { ADD: false, EDIT: false, SEARCH: true } },
            rules: {
                validations: {
                    ADD: { min_size: [5], max_size: [48], exp_reg: ["^[a-zA-ZñÑáéíóúÁÉÍÓÚ]+$"] },
                    EDIT: { min_size: [5], max_size: [48], exp_reg: ["^[a-zA-ZñÑáéíóúÁÉÍÓÚ]+$"] },
                    SEARCH: { max_size: [48], exp_reg: ["^[a-zA-ZñÑáéíóúÁÉÍÓÚ]+$"] }
                }
            }
        },
        descrip_funcionalidad: {
            html: { tag: "textarea", label: "Descripcion Funcionalidad" },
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
    columnasamostrar: ["id_funcionalidad", "nombre_funcionalidad", "descrip_funcionalidad"],
    mostrarespecial: []
};
