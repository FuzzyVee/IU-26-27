/**
 * `articulo` — clase ET3 declarativa para el backend JRIARQ.
 *
 * Origen en `JRIARQ-main/JRIARQ-main/JRIBack`:
 *   app/articulo/articulo_CONTROLLER.php
 *   app/articulo/articulo_SERVICE.php
 *   app/articulo/articulo_MODEL.php
 *
 * Artículos: metadatos de publicación y PDF del artículo.
 *
 * Solo declara su esquema; formularios, validaciones, tabla y acciones se
 * heredan de `General_Entity_Class` + `EntityHelper`.
 */

const estructura_articulo = {
    "entity": "articulo",
    "attributes": {
        "CodigoA": {
            "html": {
                "tag": "input",
                "label": "Código",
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
        "AutoresA": {
            "html": {
                "tag": "input",
                "label": "Autores",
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
        "TituloA": {
            "html": {
                "tag": "input",
                "label": "Título",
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
        "TituloR": {
            "html": {
                "tag": "input",
                "label": "Título de la revista",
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
        "ISSN": {
            "html": {
                "tag": "input",
                "label": "ISSN",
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
                            20
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            20
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            20
                        ]
                    }
                }
            }
        },
        "VolumenR": {
            "html": {
                "tag": "input",
                "label": "Volumen",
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
                            10
                        ]
                    },
                    "EDIT": {
                        "max_size": [
                            10
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            10
                        ]
                    }
                }
            }
        },
        "PagIniA": {
            "html": {
                "tag": "input",
                "label": "Página inicial",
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
                            10
                        ]
                    },
                    "EDIT": {
                        "max_size": [
                            10
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            10
                        ]
                    }
                }
            }
        },
        "PagFinA": {
            "html": {
                "tag": "input",
                "label": "Página final",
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
                            10
                        ]
                    },
                    "EDIT": {
                        "max_size": [
                            10
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            10
                        ]
                    }
                }
            }
        },
        "FechaPublicacionR": {
            "html": {
                "tag": "input",
                "label": "Fecha de publicación",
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
                        ]
                    },
                    "EDIT": {
                        "max_size": [
                            10
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            10
                        ]
                    }
                }
            }
        },
        "FicheropdfA": {
            "html": {
                "tag": "input",
                "label": "PDF del artículo",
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
        "nuevo_FicheropdfA": {
            "html": {
                "tag": "input",
                "label": "Nuevo PDF",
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
        "EstadoA": {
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
                            20
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            20
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            20
                        ]
                    }
                }
            }
        }
    },
    "columnasamostrar": [
        "CodigoA",
        "TituloA",
        "AutoresA",
        "EstadoA",
        "FicheropdfA"
    ],
    "mostrarespecial": [
        "FicheropdfA"
    ]
};
/**
 * Entidad `articulo`.
 *
 * Solo declara su estructura; formularios, validaciones, tabla, relaciones y
 * acciones se heredan de `General_Entity_Class` + `EntityHelper`.
 * @class
 * @extends General_Entity_Class
 */

class articulo extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_articulo, esTest);
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('articulo', articulo);
else entornoRegistro.articulo = articulo;
