/**
 * Entidad 'usuario'.
 * Añade `validarLetraDNI` (DNI/NIE mod 23), activada por `personalized: 'validarLetraDNI'`.
 * `id_rol` es clave foránea a `rol` (`referenceEntity`, `optionLabel: 'rol_name'`).
 * @memberof usuario
 */

const estructura_usuario = {
    entity: "usuario",
    attributes: {
        dni: {
            html: { tag: "input", label: "DNI", type: "text" },
            db: { is_pk: true, type: ["int"], is_null: { ADD: false, EDIT: false, SEARCH: true } },
            rules: {
                validations: {
                    ADD: {
                        min_size: [9],
                        max_size: [9],
                        exp_reg: ["^([0-9]{8}[A-Za-z]|[XYZxyz][0-9]{7}[A-Za-z])$"],
                        personalized: ["validarLetraDNI"]
                    },
                    EDIT: {
                        min_size: [9],
                        max_size: [9],
                        exp_reg: ["^([0-9]{8}[A-Za-z]|[XYZxyz][0-9]{7}[A-Za-z])$"],
                        personalized: ["validarLetraDNI"]
                    },
                    SEARCH: { max_size: [9], exp_reg: ["^[0-9]{0,8}[A-Za-z]?$"], personalized: ["validarLetraDNI"] }
                }
            }
        },
        usuario: {
            html: { tag: "input", label: "Usuario", type: "text" },
            db: { type: ["string"], is_null: { ADD: false, EDIT: false, SEARCH: true } },
            rules: {
                validations: {
                    ADD: { min_size: [3], max_size: [45], exp_reg: ["^[a-zA-Z0-9]+$"] },
                    EDIT: { min_size: [3], max_size: [45], exp_reg: ["^[a-zA-Z0-9]+$"] },
                    SEARCH: { max_size: [45], exp_reg: ["^[a-zA-Z0-9]*$"] }
                }
            }
        },
        id_rol: {
            html: { tag: "select", label: "Rol Asignado", options: [] },
            db: {
                is_fk: true,
                reference_entity: "rol",
                option_label: "rol_name",
                type: ["int"],
                is_null: { ADD: false, EDIT: false, SEARCH: true }
            },
            rules: {
                validations: {
                    ADD: { min_size: [1], max_size: [11], exp_reg: ["^[0-9]+$"] },
                    EDIT: { min_size: [1], max_size: [11], exp_reg: ["^[0-9]+$"] },
                    SEARCH: { max_size: [11] }
                }
            }
        },
        contrasena: {
            html: { tag: "input", label: "Contrasena", type: "password" },
            db: { type: ["string"], is_null: { ADD: false, EDIT: false, SEARCH: true } },
            rules: {
                validations: {
                    ADD: { min_size: [8], max_size: [45], exp_reg: ["^[a-zA-Z0-9]+$"] },
                    EDIT: { min_size: [8], max_size: [45], exp_reg: ["^[a-zA-Z0-9]+$"] },
                    SEARCH: { max_size: [45], exp_reg: ["^[a-zA-Z0-9]*$"] }
                }
            }
        }
    },
    columnasamostrar: ["dni", "usuario", "id_rol"],
    mostrarespecial: []
};
