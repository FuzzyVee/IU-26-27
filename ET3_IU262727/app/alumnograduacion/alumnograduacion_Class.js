/**
 * `alumnograduacion` — Alumnado de graduación: datos de acceso, datos personales y foto del acto.
 *
 * Solo declara su esquema; formularios, validaciones, tabla y acciones se
 * heredan de `General_Entity_Class` + `EntityHelper`.
 */
const estructura_alumnograduacion = {
    "entity": "alumnograduacion",
    "attributes": {
        "alumnograduacion_login": {
            "html": {
                "tag": "input",
                "label": "Login",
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
                            45
                        ],
                        "exp_reg": [
                            "^[a-zA-Z0-9._-]+$"
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            45
                        ],
                        "exp_reg": [
                            "^[a-zA-Z0-9._-]+$"
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            45
                        ],
                        "exp_reg": [
                            "^[a-zA-Z0-9._-]+$"
                        ]
                    }
                }
            }
        },
        "alumnograduacion_password": {
            "html": {
                "tag": "input",
                "label": "Contraseña",
                "type": "password"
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
                            45
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            45
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            45
                        ]
                    }
                }
            }
        },
        "alumnograduacion_nombre": {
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
                            45
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            45
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            45
                        ]
                    }
                }
            }
        },
        "alumnograduacion_apellidos": {
            "html": {
                "tag": "input",
                "label": "Apellidos",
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
        "alumnograduacion_titulacion": {
            "html": {
                "tag": "input",
                "label": "Titulación",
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
        "alumnograduacion_dni": {
            "html": {
                "tag": "input",
                "label": "DNI",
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
                            9
                        ],
                        "max_size": [
                            9
                        ],
                        "exp_reg": [
                            "^[0-9]{8}[A-Za-z]$"
                        ],
                        "personalized": [
                            "personalize_dni"
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            9
                        ],
                        "max_size": [
                            9
                        ],
                        "exp_reg": [
                            "^[0-9]{8}[A-Za-z]$"
                        ],
                        "personalized": [
                            "personalize_dni"
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            9
                        ],
                        "exp_reg": [
                            "^[0-9]{0,8}[A-Za-z]?$"
                        ],
                        "personalized": [
                            "personalize_dni"
                        ]
                    }
                }
            }
        },
        "alumnograduacion_telefono": {
            "html": {
                "tag": "input",
                "label": "Teléfono",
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
                            9
                        ],
                        "max_size": [
                            9
                        ],
                        "exp_reg": [
                            "^[0-9]{9}$"
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            9
                        ],
                        "max_size": [
                            9
                        ],
                        "exp_reg": [
                            "^[0-9]{9}$"
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            9
                        ],
                        "exp_reg": [
                            "^[0-9]*$"
                        ]
                    }
                }
            }
        },
        "alumnograduacion_direccion": {
            "html": {
                "tag": "textarea",
                "label": "Dirección"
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
        "alumnograduacion_email": {
            "html": {
                "tag": "input",
                "label": "Email",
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
                            45
                        ],
                        "exp_reg": [
                            "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$"
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            45
                        ],
                        "exp_reg": [
                            "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$"
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            45
                        ],
                        "exp_reg": [
                            "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$"
                        ]
                    }
                }
            }
        },
        "alumnograduacion_fotoacto": {
            "html": {
                "tag": "input",
                "label": "Foto del acto",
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
        "nuevo_alumnograduacion_fotoacto": {
            "html": {
                "tag": "input",
                "label": "Nueva foto del acto",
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
                                    "image/jpeg",
                                    "image/jpg"
                                ]
                            }
                        ],
                        "format_name_file": [
                            {
                                "format_name_file": "^[A-Za-z0-9._-]{1,150}\\.(jpg|jpeg)$"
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
                                    "image/jpeg",
                                    "image/jpg"
                                ]
                            }
                        ],
                        "format_name_file": [
                            {
                                "format_name_file": "^[A-Za-z0-9._-]{1,150}\\.(jpg|jpeg)$"
                            }
                        ]
                    }
                }
            }
        }
    },
    "columnasamostrar": [
        "alumnograduacion_dni",
        "alumnograduacion_nombre",
        "alumnograduacion_apellidos",
        "alumnograduacion_fotoacto"
    ],
    "mostrarespecial": [
        "alumnograduacion_fotoacto"
    ]
};
/**
 * Entidad `alumnograduacion`.
 *
 * Solo declara su estructura; formularios, validaciones, tabla, relaciones y
 * acciones se heredan de `General_Entity_Class` + `EntityHelper`.
 * @class
 * @extends General_Entity_Class
 */

class alumnograduacion extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_alumnograduacion, esTest);
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('alumnograduacion', alumnograduacion);
else entornoRegistro.alumnograduacion = alumnograduacion;
