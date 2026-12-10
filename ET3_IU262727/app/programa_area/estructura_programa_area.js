/**
 * `programa_area` — Relación N:M entre programas y áreas.
 */
const estructura_programa_area = {
    entity: "programa_area",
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
        id_area: {
            html: { tag: "select", label: "Área" },
            db: {
                is_pk: true,
                is_fk: true,
                reference_entity: "area",
                reference_key: "id_area",
                option_label: "nombre_area",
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
    columnasamostrar: ["id_programa", "id_area"],
    mostrarespecial: []
};
