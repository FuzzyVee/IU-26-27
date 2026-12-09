/**
 * `Montse_usuario` — clase ET3 declarativa para el backend JRIARQ.
 *
 * Origen en `JRIARQ-main/JRIARQ-main/JRIBack`:
 *   app/Montse_usuario/Montse_usuario_CONTROLLER.php
 *   app/Montse_usuario/Montse_usuario_SERVICE.php
 *   app/Montse_usuario/Montse_usuario_MODEL.php
 *
 * Usuarios del módulo Montse con datos personales y de acceso.
 *
 * Solo declara su esquema; formularios, validaciones, tabla y acciones se
 * heredan de `General_Entity_Class` + `EntityHelper`.
 */

const estructura_Montse_usuario = {
    "entity": "Montse_usuario",
    "attributes": {
        "usuario_login": {
            "html": {
                "tag": "input",
                "label": "Login",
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
        "usuario_password": {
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
        "usuario_dni": {
            "html": {
                "tag": "input",
                "label": "DNI",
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
                            "^[0-9]{8}[A-Za-z]$"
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
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            9
                        ],
                        "exp_reg": [
                            "^[0-9]{0,8}[A-Za-z]?$"
                        ]
                    }
                }
            }
        },
        "usuario_nombre": {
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
        "usuario_apellidos": {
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
        "usuario_telefono": {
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
        "usuario_email": {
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
        "usuario_direccion": {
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
        "usuario_fechaNacimiento": {
            "html": {
                "tag": "input",
                "label": "Fecha de nacimiento",
                "type": "date"
            },
            "db": {
                "type": [
                    "date"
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
                            10
                        ],
                        "exp_reg": [
                            "^[0-9]{2}/[0-9]{2}/[0-9]{4}$"
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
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
        "usuario_pais": {
            "html": {
                "tag": "input",
                "label": "País",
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
        "usuario_genero": {
            "html": {
                "tag": "input",
                "label": "Género",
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
        "usuario_estudios": {
            "html": {
                "tag": "input",
                "label": "Estudios",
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
        "usuario_rol": {
            "html": {
                "tag": "input",
                "label": "Rol",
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
        "usuario_login",
        "usuario_nombre",
        "usuario_apellidos",
        "usuario_rol"
    ],
    "mostrarespecial": []
};
/**
 * Entidad `Montse_usuario`.
 *
 * Solo declara su estructura; formularios, validaciones, tabla, relaciones y
 * acciones se heredan de `General_Entity_Class` + `EntityHelper`.
 * @class
 * @extends General_Entity_Class
 */

class Montse_usuario extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_Montse_usuario, esTest);
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('Montse_usuario', Montse_usuario);
else entornoRegistro.Montse_usuario = Montse_usuario;
