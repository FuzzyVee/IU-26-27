/**
 * `Montse_proceso` — clase ET3 declarativa para el backend JRIARQ.
 *
 * Origen en `JRIARQ-main/JRIARQ-main/JRIBack`:
 *   app/Montse_proceso/Montse_proceso_CONTROLLER.php
 *   app/Montse_proceso/Montse_proceso_SERVICE.php
 *   app/Montse_proceso/Montse_proceso_MODEL.php
 *
 * Procesos con documentación adjunta y fecha de aprobación.
 *
 * NOTA: El backend usa 'proceso_file' como nombre del input de subida en $this->files; el frontend usa la convención 'nuevo_proceso_file'.
 * Solo declara su esquema; formularios, validaciones, tabla y acciones se
 * heredan de `General_Entity_Class` + `EntityHelper`.
 */

const estructura_Montse_proceso = {
    "entity": "Montse_proceso",
    "attributes": {
        "proceso_id": {
            "html": {
                "tag": "input",
                "label": "ID Proceso",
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
        "proceso_name": {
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
        "proceso_description": {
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
        "proceso_owner": {
            "html": {
                "tag": "input",
                "label": "Responsable",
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
        "proceso_category": {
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
        "proceso_file": {
            "html": {
                "tag": "input",
                "label": "Fichero del proceso",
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
        "nuevo_proceso_file": {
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
                                "max_size_file": 5000000
                            }
                        ],
                        "type_file": [
                            {
                                "type_file": [
                                    "application/pdf"
                                ]
                            }
                        ],
                        "format_name_file": [
                            {
                                "format_name_file": "^[A-Za-z0-9._-]{1,150}\\.(pdf)$"
                            }
                        ]
                    },
                    "EDIT": {
                        "max_size_file": [
                            {
                                "max_size_file": 5000000
                            }
                        ],
                        "type_file": [
                            {
                                "type_file": [
                                    "application/pdf"
                                ]
                            }
                        ],
                        "format_name_file": [
                            {
                                "format_name_file": "^[A-Za-z0-9._-]{1,150}\\.(pdf)$"
                            }
                        ]
                    }
                }
            }
        },
        "proceso_url": {
            "html": {
                "tag": "input",
                "label": "URL",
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
                            200
                        ]
                    },
                    "EDIT": {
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
        "proceso_approved_date": {
            "html": {
                "tag": "input",
                "label": "Fecha de aprobación",
                "type": "date"
            },
            "db": {
                "type": [
                    "date"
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
                            10
                        ],
                        "exp_reg": [
                            "^[0-9]{2}/[0-9]{2}/[0-9]{4}$"
                        ]
                    },
                    "EDIT": {
                        "max_size": [
                            10
                        ],
                        "exp_reg": [
                            "^[0-9]{2}/[0-9]{2}/[0-9]{4}$"
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            10
                        ],
                        "exp_reg": [
                            "^[0-9]{2}/[0-9]{2}/[0-9]{4}$"
                        ]
                    }
                }
            }
        },
        "proceso_status": {
            "html": {
                "tag": "input",
                "label": "Estado",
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
        }
    },
    "columnasamostrar": [
        "proceso_id",
        "proceso_name",
        "proceso_category",
        "proceso_status",
        "proceso_file"
    ],
    "mostrarespecial": [
        "proceso_file"
    ]
};
/**
 * Entidad `Montse_proceso`.
 *
 * Solo declara su estructura; formularios, validaciones, tabla, relaciones y
 * acciones se heredan de `General_Entity_Class` + `EntityHelper`.
 * @class
 * @extends General_Entity_Class
 */

class Montse_proceso extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_Montse_proceso, esTest);
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('Montse_proceso', Montse_proceso);
else entornoRegistro.Montse_proceso = Montse_proceso;
