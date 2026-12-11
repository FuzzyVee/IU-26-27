/**
 * Entidad 'persona'.
 * Añade validaciones personalizadas `personalized_<campo>` (activadas por flag
 * `personalized`; EntityHelper también las encuentra como `specialized_<campo>`):
 * DNI (mod 23), fecha real, teléfono, email.
 * @memberof persona
 */

const estructura_persona = {
    entity: "persona",
    // El backend de persona ya convierte las fechas: no convertirlas en el cliente.
    convertirFechasBackend: false,
    attributes: {
        dni: {
            html: { tag: "select", label: "DNI" },
            db: {
                is_pk: true,
                is_fk: true,
                reference_entity: "usuario",
                reference_key: "dni",
                type: ["int"],
                is_null: { ADD: false, EDIT: false, SEARCH: true }
            },
            rules: {
                validations: {
                    ADD: {
                        min_size: [9],
                        max_size: [9],
                        exp_reg: ["^[0-9]{8}[A-Za-z]$"],
                        personalized: ["personalized_dni"]
                    },
                    EDIT: {
                        min_size: [9],
                        max_size: [9],
                        exp_reg: ["^[0-9]{8}[A-Za-z]$"],
                        personalized: ["personalized_dni"]
                    },
                    SEARCH: { max_size: [9], exp_reg: ["^[0-9]{0,8}[A-Za-z]?$"], personalized: ["personalized_dni"] }
                }
            }
        },
        nombre_persona: {
            html: { tag: "input", label: "Nombre", type: "text" },
            db: { type: ["string"], is_null: { ADD: false, EDIT: false, SEARCH: true } },
            rules: {
                validations: {
                    ADD: { min_size: [2], max_size: [45], exp_reg: ["^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s\\.\\-]+$"] },
                    EDIT: { min_size: [2], max_size: [45], exp_reg: ["^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s\\.\\-]+$"] },
                    SEARCH: { max_size: [45], exp_reg: ["^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s\\.\\-]+$"] }
                }
            }
        },
        apellidos_persona: {
            html: { tag: "input", label: "Apellidos", type: "text" },
            db: { type: ["string"], is_null: { ADD: false, EDIT: false, SEARCH: true } },
            rules: {
                validations: {
                    ADD: { min_size: [3], max_size: [100], exp_reg: ["^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s\\.\\-]+$"] },
                    EDIT: { min_size: [3], max_size: [100], exp_reg: ["^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s\\.\\-]+$"] },
                    SEARCH: { max_size: [100], exp_reg: ["^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s\\.\\-]+$"] }
                }
            }
        },
        fechaNacimiento_persona: {
            html: { tag: "input", label: "Fecha Nacimiento", type: "date" },
            db: { type: ["date"], is_null: { ADD: true, EDIT: true, SEARCH: true } },
            rules: {
                validations: {
                    ADD: {
                        max_size: [10],
                        exp_reg: ["^(?:0[1-9]|[12]\\d|3[01])/(?:0[1-9]|1[0-2])/(?:19|20)\\d{2}$"],
                        personalized: ["personalized_fechaNacimiento_persona"]
                    },
                    EDIT: {
                        max_size: [10],
                        exp_reg: ["^(?:0[1-9]|[12]\\d|3[01])/(?:0[1-9]|1[0-2])/(?:19|20)\\d{2}$"],
                        personalized: ["personalized_fechaNacimiento_persona"]
                    },
                    SEARCH: {
                        max_size: [10],
                        exp_reg: ["^(?:0[1-9]|[12]\\d|3[01])/(?:0[1-9]|1[0-2])/(?:19|20)\\d{2}$"],
                        personalized: ["personalized_fechaNacimiento_persona"]
                    }
                }
            }
        },
        direccion_persona: {
            html: { tag: "textarea", label: "Direccion", rows: 2, columns: 50 },
            db: { type: ["string"], is_null: { ADD: false, EDIT: false, SEARCH: true } },
            rules: {
                validations: {
                    ADD: { min_size: [10], max_size: [200], exp_reg: ["^[a-zA-Z0-9ñÑáéíóúÁÉÍÓÚ\\s./;-]+$"] },
                    EDIT: { min_size: [10], max_size: [200], exp_reg: ["^[a-zA-Z0-9ñÑáéíóúÁÉÍÓÚ\\s./;-]+$"] },
                    SEARCH: { max_size: [200], exp_reg: ["^[a-zA-Z0-9ñÑáéíóúÁÉÍÓÚ\\s./;-]+$"] }
                }
            }
        },
        telefono_persona: {
            html: { tag: "input", label: "Telefono", type: "text" },
            db: { type: ["string"], is_null: { ADD: false, EDIT: false, SEARCH: true } },
            rules: {
                validations: {
                    ADD: {
                        min_size: [9],
                        max_size: [9],
                        exp_reg: ["^[0-9]{9}$"],
                        personalized: ["personalized_telefono_persona"]
                    },
                    EDIT: {
                        min_size: [9],
                        max_size: [9],
                        exp_reg: ["^[0-9]{9}$"],
                        personalized: ["personalized_telefono_persona"]
                    },
                    SEARCH: { max_size: [9], exp_reg: ["^[0-9]*$"] }
                }
            }
        },
        email_persona: {
            html: { tag: "input", label: "Email", type: "text" },
            db: { type: ["string"], is_null: { ADD: false, EDIT: false, SEARCH: true } },
            rules: {
                validations: {
                    ADD: {
                        min_size: [3],
                        max_size: [45],
                        exp_reg: ["^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$"],
                        personalized: ["personalized_email_persona"]
                    },
                    EDIT: {
                        min_size: [3],
                        max_size: [45],
                        exp_reg: ["^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$"],
                        personalized: ["personalized_email_persona"]
                    },
                    SEARCH: { max_size: [45], exp_reg: ["^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$"] }
                }
            }
        },
        foto_persona: {
            html: { tag: "input", label: "Foto", type: "text" },
            db: { type: ["string"], is_null: { ADD: true, EDIT: true, SEARCH: true } },
            rules: {
                validations: { SEARCH: { max_size: [45], exp_reg: ["^[a-zA-Z0-9_-]{0,150}\\.(jpg|jpeg)$"] } }
            }
        },
        nuevo_foto_persona: {
            html: { tag: "input", label: "Nueva Foto", type: "file" },
            db: { type: ["string"], is_null: { ADD: true, EDIT: true, SEARCH: true } },
            rules: {
                validations: {
                    ADD: {
                        exist_file: [true],
                        max_size_file: [{ max_size_file: 2097152 }],
                        type_file: [{ type_file: ["image/jpeg", "image/jpg"] }],
                        format_name_file: [{ format_name_file: "^[a-zA-Z0-9_-]{0,150}\\.(jpg|jpeg)$" }]
                    },
                    EDIT: {
                        max_size_file: [{ max_size_file: 2097152 }],
                        type_file: [{ type_file: ["image/jpeg", "image/jpg"] }],
                        format_name_file: [{ format_name_file: "^[a-zA-Z0-9_-]{0,150}\\.(jpg|jpeg)$" }]
                    }
                }
            }
        }
    },
    columnasamostrar: ["dni", "nombre_persona", "foto_persona"],
};
