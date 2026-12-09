/**
 * `analysis_preparation` — clase ET3 declarativa para el backend JRIARQ.
 *
 * Origen en `JRIARQ-main/JRIARQ-main/JRIBack`:
 *   app/analysis_preparation/analysis_preparation_CONTROLLER.php
 *   app/analysis_preparation/analysis_preparation_SERVICE.php
 *   app/analysis_preparation/analysis_preparation_MODEL.php
 *
 * Preparación de análisis: datos descriptivos y fichero adjunto.
 *
 * NOTA: El backend declara el campo de destino como 'analysis_preparation' en $this->files, pero la API expone 'file_analysis_preparation' en listaAtributos.
 * Solo declara su esquema; formularios, validaciones, tabla y acciones se
 * heredan de `General_Entity_Class` + `EntityHelper`.
 */

const estructura_analysis_preparation = {
    "entity": "analysis_preparation",
    "attributes": {
        "id_analysis_preparation": {
            "html": {
                "tag": "input",
                "label": "ID Preparación",
                "type": "text"
            },
            "db": {
                "is_pk": true,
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
        "name_analysis_preparation": {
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
        "description_analysis_preparation": {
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
        "bib_analysis_preparation": {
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
        "file_analysis_preparation": {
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
        "nuevo_file_analysis_preparation": {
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
                                "max_size_file": 2000000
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
                                "max_size_file": 2000000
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
        "id_analysis_preparation",
        "name_analysis_preparation",
        "file_analysis_preparation"
    ],
    "mostrarespecial": [
        "file_analysis_preparation"
    ]
};
/**
 * Entidad `analysis_preparation`.
 *
 * Solo declara su estructura; formularios, validaciones, tabla, relaciones y
 * acciones se heredan de `General_Entity_Class` + `EntityHelper`.
 * @class
 * @extends General_Entity_Class
 */

class analysis_preparation extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_analysis_preparation, esTest);
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('analysis_preparation', analysis_preparation);
else entornoRegistro.analysis_preparation = analysis_preparation;
