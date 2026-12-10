/**
 * `programa_etiqueta` — Relación N:M entre programas y etiquetas.
 */
const estructura_programa_etiqueta = {
    entity: "programa_etiqueta",
    attributes: {
        id_programa: {
            html: { tag: "select", label: "Programa" },
            db: {
                is_pk: true,
                is_fk: true,
                reference_entity: "programa",
                reference_key: "id_programa",
                option_label: "nombre_programa",
                type: ["int"],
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
        id_etiqueta: {
            html: { tag: "select", label: "Etiqueta" },
            db: {
                is_pk: true,
                is_fk: true,
                reference_entity: "etiqueta",
                reference_key: "id_etiqueta",
                option_label: "nombre_etiqueta",
                type: ["int"],
                is_null: { ADD: false, EDIT: false, SEARCH: true }
            },
            rules: {
                validations: {
                    ADD: { min_size: [1], max_size: [11] },
                    EDIT: { min_size: [1], max_size: [11] },
                    SEARCH: { max_size: [11] }
                }
            }
        }
    },
    columnasamostrar: ["id_programa", "id_etiqueta"],
    mostrarespecial: []
};
