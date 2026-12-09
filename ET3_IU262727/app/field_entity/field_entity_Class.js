/**
 * `field_entity` — clase ET3 declarativa para el backend JRIARQ.
 *
 * Origen en `JRIARQ-main/JRIARQ-main/JRIBack`:
 *   app/field_entity/field_entity_CONTROLLER.php
 *   app/field_entity/field_entity_SERVICE.php
 *   app/field_entity/field_entity_MODEL.php
 *
 * Metadatos de campos de formulario: cada campo pertenece a un formulario (form_entity).
 *
 * Solo declara su esquema; formularios, validaciones, tabla y acciones se
 * heredan de `General_Entity_Class` + `EntityHelper`.
 */

const estructura_field_entity = {
    "entity": "field_entity",
    "attributes": {
        "id_form_entity": {
            "html": {
                "tag": "select",
                "label": "Formulario"
            },
            "db": {
                "is_fk": true,
                "reference_entity": "form_entity",
                "reference_key": "id_form_entity",
                "option_label": "name_entity",
                "type": [
                    "int"
                ],
                "is_null": {
                    "ADD": false,
                    "EDIT": false,
                    "SEARCH": true
                }
            },
            "rules": {
                "validations": {
                    "ADD": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            11
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            11
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            11
                        ]
                    }
                }
            }
        },
        "id_field_entity": {
            "html": {
                "tag": "input",
                "label": "ID Campo",
                "type": "text"
            },
            "db": {
                "is_pk": true,
                "is_autoincrement": true,
                "type": [
                    "int"
                ],
                "is_null": {
                    "ADD": true,
                    "EDIT": false,
                    "SEARCH": true
                }
            },
            "rules": {
                "validations": {
                    "ADD": {
                        "max_size": [
                            11
                        ],
                        "exp_reg": [
                            "^[0-9]+$"
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            11
                        ],
                        "exp_reg": [
                            "^[0-9]+$"
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            11
                        ],
                        "exp_reg": [
                            "^[0-9]+$"
                        ]
                    }
                }
            }
        },
        "name_field_entity": {
            "html": {
                "tag": "input",
                "label": "Nombre del campo",
                "type": "text"
            },
            "db": {
                "type": [
                    "string"
                ],
                "is_null": {
                    "ADD": false,
                    "EDIT": false,
                    "SEARCH": true
                }
            },
            "rules": {
                "validations": {
                    "ADD": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            50
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            50
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            50
                        ]
                    }
                }
            }
        },
        "primary_field_entity": {
            "html": {
                "tag": "select",
                "label": "¿Es clave primaria?",
                "options": [
                    "SI",
                    "NO"
                ]
            },
            "db": {
                "type": [
                    "string"
                ],
                "is_null": {
                    "ADD": false,
                    "EDIT": false,
                    "SEARCH": true
                }
            },
            "rules": {
                "validations": {
                    "ADD": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            2
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            2
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            2
                        ]
                    }
                }
            }
        },
        "autoincrement_field_entity": {
            "html": {
                "tag": "select",
                "label": "¿Es autoincremental?",
                "options": [
                    "SI",
                    "NO"
                ]
            },
            "db": {
                "type": [
                    "string"
                ],
                "is_null": {
                    "ADD": false,
                    "EDIT": false,
                    "SEARCH": true
                }
            },
            "rules": {
                "validations": {
                    "ADD": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            2
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            2
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            2
                        ]
                    }
                }
            }
        },
        "null_field_entity": {
            "html": {
                "tag": "select",
                "label": "¿Admite nulos?",
                "options": [
                    "SI",
                    "NO"
                ]
            },
            "db": {
                "type": [
                    "string"
                ],
                "is_null": {
                    "ADD": false,
                    "EDIT": false,
                    "SEARCH": true
                }
            },
            "rules": {
                "validations": {
                    "ADD": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            2
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            2
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            2
                        ]
                    }
                }
            }
        },
        "type_field_entity": {
            "html": {
                "tag": "select",
                "label": "Tipo",
                "options": [
                    "int",
                    "string",
                    "date",
                    "enum"
                ]
            },
            "db": {
                "type": [
                    "string"
                ],
                "is_null": {
                    "ADD": false,
                    "EDIT": false,
                    "SEARCH": true
                }
            },
            "rules": {
                "validations": {
                    "ADD": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            6
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            6
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            6
                        ]
                    }
                }
            }
        },
        "max_length_field_entity": {
            "html": {
                "tag": "input",
                "label": "Longitud máxima",
                "type": "text"
            },
            "db": {
                "type": [
                    "string"
                ],
                "is_null": {
                    "ADD": false,
                    "EDIT": false,
                    "SEARCH": true
                }
            },
            "rules": {
                "validations": {
                    "ADD": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            4
                        ],
                        "exp_reg": [
                            "^[0-9]+$"
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            4
                        ],
                        "exp_reg": [
                            "^[0-9]+$"
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            4
                        ],
                        "exp_reg": [
                            "^[0-9]+$"
                        ]
                    }
                }
            }
        },
        "class_field_entity": {
            "html": {
                "tag": "input",
                "label": "Clase CSS",
                "type": "text"
            },
            "db": {
                "type": [
                    "string"
                ],
                "is_null": {
                    "ADD": true,
                    "EDIT": true,
                    "SEARCH": true
                }
            },
            "rules": {
                "validations": {
                    "ADD": {
                        "max_size": [
                            60
                        ]
                    },
                    "EDIT": {
                        "max_size": [
                            60
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            60
                        ]
                    }
                }
            }
        },
        "on_blur_field_entity": {
            "html": {
                "tag": "input",
                "label": "Evento onblur",
                "type": "text"
            },
            "db": {
                "type": [
                    "string"
                ],
                "is_null": {
                    "ADD": true,
                    "EDIT": true,
                    "SEARCH": true
                }
            },
            "rules": {
                "validations": {
                    "ADD": {
                        "max_size": [
                            60
                        ]
                    },
                    "EDIT": {
                        "max_size": [
                            60
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            60
                        ]
                    }
                }
            }
        }
    },
    "columnasamostrar": [
        "id_field_entity",
        "id_form_entity",
        "name_field_entity",
        "type_field_entity",
        "primary_field_entity"
    ],
    "mostrarespecial": []
};
/**
 * Entidad `field_entity`.
 *
 * Solo declara su estructura; formularios, validaciones, tabla, relaciones y
 * acciones se heredan de `General_Entity_Class` + `EntityHelper`.
 * @class
 * @extends General_Entity_Class
 */

class field_entity extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_field_entity, esTest);
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('field_entity', field_entity);
else entornoRegistro.field_entity = field_entity;
