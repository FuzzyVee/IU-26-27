/**
 * `area` — Área: agrupación simple con identificador y nombre.
 */
const estructura_area = {
    entity: "area",
    attributes: {
        id_area: {
            html: { tag: "input", label: "ID Área", type: "text" },
            db: {
                is_pk: true,
                is_autoincrement: true,
                type: ["int"],
                is_null: { ADD: true, EDIT: false, SEARCH: true }
            },
            rules: {
                validations: {
                    ADD: { max_size: [11], exp_reg: ["^[0-9]+$"] },
                    EDIT: { min_size: [1], max_size: [11], exp_reg: ["^[0-9]+$"] },
                    SEARCH: { max_size: [11], exp_reg: ["^[0-9]+$"] }
                }
            }
        },
        nombre_area: {
            html: { tag: "input", label: "Nombre Área", type: "text" },
            db: { type: ["string"], is_null: { ADD: false, EDIT: false, SEARCH: true } },
            rules: {
                validations: {
                    ADD: { min_size: [1], max_size: [60] },
                    EDIT: { min_size: [1], max_size: [60] },
                    SEARCH: { max_size: [60] }
                }
            }
        }
    },
    columnasamostrar: ["id_area", "nombre_area"],
    mostrarespecial: []
};
