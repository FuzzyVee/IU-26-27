/**
 * `characteristic` — clase ET3 declarativa para el backend JRIARQ.
 *
 * Origen en `JRIARQ-main/JRIARQ-main/JRIBack`:
 *   app/characteristic/characteristic_CONTROLLER.php
 *   app/characteristic/characteristic_SERVICE.php
 *   app/characteristic/characteristic_MODEL.php
 *
 * Características de los programas y su documentación adjunta.
 *
 * NOTA: El backend declara el campo de destino como 'characteristic' en $this->files, pero la API expone 'file_characteristic' en listaAtributos.
 * Solo declara su esquema; formularios, validaciones, tabla y acciones se
 * heredan de `General_Entity_Class` + `EntityHelper`.
 */

const estructura_characteristic = {
    "entity": "characteristic",
    "attributes": {
        "id_characteristic": {
            "html": {
                "tag": "input",
                "label": "ID Característica",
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
        "name_characteristic": {
            "html": {
                "tag": "input",
                "label": "Nombre",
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
                            60
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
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
        "description_characteristic": {
            "html": {
                "tag": "textarea",
                "label": "Descripción"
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
                            200
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            200
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            200
                        ]
                    }
                }
            }
        },
        "data_type_characteristic": {
            "html": {
                "tag": "input",
                "label": "Tipo de dato",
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
                            30
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            30
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            30
                        ]
                    }
                }
            }
        },
        "category_characteristic": {
            "html": {
                "tag": "input",
                "label": "Categoría",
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
                            30
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            30
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            30
                        ]
                    }
                }
            }
        },
        "bibref_characteristic": {
            "html": {
                "tag": "input",
                "label": "Referencia bibliográfica",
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
                            100
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            100
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            100
                        ]
                    }
                }
            }
        },
        "file_characteristic": {
            "html": {
                "tag": "input",
                "label": "Fichero",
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
                    "SEARCH": {
                        "max_size": [
                            150
                        ]
                    }
                }
            }
        },
        "nuevo_file_characteristic": {
            "html": {
                "tag": "input",
                "label": "Nuevo fichero",
                "type": "file"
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
                        "max_size_file": [
                            {
                                "max_size_file": 200000
                            }
                        ],
                        "type_file": [
                            {
                                "type_file": [
                                    "application/pdf",
                                    "application/msword",
                                    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                ]
                            }
                        ],
                        "format_name_file": [
                            {
                                "format_name_file": "^[A-Za-z0-9._-]{1,150}\\.(pdf|doc|docx)$"
                            }
                        ]
                    },
                    "EDIT": {
                        "max_size_file": [
                            {
                                "max_size_file": 200000
                            }
                        ],
                        "type_file": [
                            {
                                "type_file": [
                                    "application/pdf",
                                    "application/msword",
                                    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                ]
                            }
                        ],
                        "format_name_file": [
                            {
                                "format_name_file": "^[A-Za-z0-9._-]{1,150}\\.(pdf|doc|docx)$"
                            }
                        ]
                    }
                }
            }
        }
    },
    "columnasamostrar": [
        "id_characteristic",
        "name_characteristic",
        "category_characteristic",
        "file_characteristic"
    ],
    "mostrarespecial": [
        "file_characteristic"
    ]
};
/**
 * Entidad `characteristic`.
 *
 * Solo declara su estructura; formularios, validaciones, tabla, relaciones y
 * acciones se heredan de `General_Entity_Class` + `EntityHelper`.
 * @class
 * @extends General_Entity_Class
 */

class characteristic extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_characteristic, esTest);
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('characteristic', characteristic);
else entornoRegistro.characteristic = characteristic;
