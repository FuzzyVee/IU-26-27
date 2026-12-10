/**
 * `Montse_aportacion` — Aportaciones asociadas a un proceso y a una ubicación.
 */
const estructura_Montse_aportacion = {
    entity: "Montse_aportacion",
    attributes: {
        aportacion_id: {
            html: { tag: "input", label: "ID Aportación", type: "text" },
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
        aportacion_site: {
            html: { tag: "input", label: "Ubicación", type: "text" },
            db: { type: ["string"], is_null: { ADD: false, EDIT: false, SEARCH: true } },
            rules: {
                validations: {
                    ADD: { min_size: [1], max_size: [60] },
                    EDIT: { min_size: [1], max_size: [60] },
                    SEARCH: { max_size: [60] }
                }
            }
        },
        aportacion_owner: {
            html: { tag: "input", label: "Autor", type: "text" },
            db: { type: ["string"], is_null: { ADD: false, EDIT: false, SEARCH: true } },
            rules: {
                validations: {
                    ADD: { min_size: [1], max_size: [60] },
                    EDIT: { min_size: [1], max_size: [60] },
                    SEARCH: { max_size: [60] }
                }
            }
        },
        aportacion_date: {
            html: { tag: "input", label: "Fecha", type: "date" },
            db: { type: ["date"], is_null: { ADD: false, EDIT: false, SEARCH: true } },
            rules: {
                validations: {
                    ADD: { min_size: [1], max_size: [10], exp_reg: ["^[0-9]{2}/[0-9]{2}/[0-9]{4}$"] },
                    EDIT: { min_size: [1], max_size: [10], exp_reg: ["^[0-9]{2}/[0-9]{2}/[0-9]{4}$"] },
                    SEARCH: { max_size: [10], exp_reg: ["^[0-9]{2}/[0-9]{2}/[0-9]{4}$"] }
                }
            }
        },
        proceso_id: {
            html: { tag: "select", label: "Proceso" },
            db: {
                is_fk: true,
                reference_entity: "Montse_proceso",
                reference_key: "proceso_id",
                option_label: "proceso_name",
                type: ["string"],
                is_null: { ADD: false, EDIT: false, SEARCH: true }
            },
            rules: {
                validations: {
                    ADD: { min_size: [1], max_size: [11] },
                    EDIT: { min_size: [1], max_size: [11] },
                    SEARCH: { max_size: [11] }
                }
            }
        },
        aportacion_value: {
            html: { tag: "textarea", label: "Valor" },
            db: { type: ["string"], is_null: { ADD: false, EDIT: false, SEARCH: true } },
            rules: {
                validations: {
                    ADD: { min_size: [1], max_size: [200] },
                    EDIT: { min_size: [1], max_size: [200] },
                    SEARCH: { max_size: [200] }
                }
            }
        }
    },
    columnasamostrar: ["aportacion_id", "aportacion_site", "aportacion_owner", "aportacion_date", "proceso_id"],
    mostrarespecial: []
};
