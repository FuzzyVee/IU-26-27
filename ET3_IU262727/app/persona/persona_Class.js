
/**
 * Entidad 'persona'.
 * Solo declara su esquema; hereda todo de General_Entity_Class.
 * Añade validaciones personalizadas `personalize_*` (activadas por flag `personalized`):
 * DNI (mod 23), fecha real, teléfono, email.
 */

const estructura_persona = {
    "entity": "persona",
    "attributes": {
        "dni": {
            "html": {
                "tag": "select",
                "label": "DNI"
            },
            "db": {
                "is_pk": true,
                "is_fk": true,
                "reference_entity": "usuario",
                "reference_key": "dni",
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
        "nombre_persona": {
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
                            2
                        ],
                        "max_size": [
                            45
                        ],
                        "exp_reg": [
                            "^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s\\.\\-]+$"
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            2
                        ],
                        "max_size": [
                            45
                        ],
                        "exp_reg": [
                            "^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s\\.\\-]+$"
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            45
                        ],
                        "exp_reg": [
                            "^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s\\.\\-]+$"
                        ]
                    }
                }
            }
        },
        "apellidos_persona": {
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
                            3
                        ],
                        "max_size": [
                            100
                        ],
                        "exp_reg": [
                            "^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s\\.\\-]+$"
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            3
                        ],
                        "max_size": [
                            100
                        ],
                        "exp_reg": [
                            "^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s\\.\\-]+$"
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            100
                        ],
                        "exp_reg": [
                            "^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s\\.\\-]+$"
                        ]
                    }
                }
            }
        },
        "fechaNacimiento_persona": {
            "html": {
                "tag": "input",
                "label": "Fecha Nacimiento",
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
                            "^(?:0[1-9]|[12]\\d|3[01])/(?:0[1-9]|1[0-2])/(?:19|20)\\d{2}$"
                        ],
                        "personalized": [
                            "personalize_fechaNacimiento_persona"
                        ]
                    },
                    "EDIT": {
                        "max_size": [
                            10
                        ],
                        "exp_reg": [
                            "^(?:0[1-9]|[12]\\d|3[01])/(?:0[1-9]|1[0-2])/(?:19|20)\\d{2}$"
                        ],
                        "personalized": [
                            "personalize_fechaNacimiento_persona"
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            10
                        ],
                        "exp_reg": [
                            "^(?:0[1-9]|[12]\\d|3[01])/(?:0[1-9]|1[0-2])/(?:19|20)\\d{2}$"
                        ],
                        "personalized": [
                            "personalize_fechaNacimiento_persona"
                        ]
                    }
                }
            }
        },
        "direccion_persona": {
            "html": {
                "tag": "textarea",
                "label": "Direccion"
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
                            10
                        ],
                        "max_size": [
                            200
                        ],
                        "exp_reg": [
                            "^[a-zA-Z0-9ñÑáéíóúÁÉÍÓÚ\\s./;-]+$"
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            10
                        ],
                        "max_size": [
                            200
                        ],
                        "exp_reg": [
                            "^[a-zA-Z0-9ñÑáéíóúÁÉÍÓÚ\\s./;-]+$"
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            200
                        ],
                        "exp_reg": [
                            "^[a-zA-Z0-9ñÑáéíóúÁÉÍÓÚ\\s./;-]+$"
                        ]
                    }
                }
            }
        },
        "telefono_persona": {
            "html": {
                "tag": "input",
                "label": "Telefono",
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
                        ],
                        "personalized": [
                            "personalize_telefono_persona"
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
                        ],
                        "personalized": [
                            "personalize_telefono_persona"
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
        "email_persona": {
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
                            3
                        ],
                        "max_size": [
                            45
                        ],
                        "exp_reg": [
                            "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$"
                        ],
                        "personalized": [
                            "personalize_email_persona"
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            3
                        ],
                        "max_size": [
                            45
                        ],
                        "exp_reg": [
                            "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$"
                        ],
                        "personalized": [
                            "personalize_email_persona"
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
        "foto_persona": {
            "html": {
                "tag": "input",
                "label": "Foto",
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
                            45
                        ],
                        "exp_reg": [
                            "^[a-zA-Z0-9_-]{0,150}\\.(jpg|jpeg)$"
                        ]
                    }
                }
            }
        },
        "nuevo_foto_persona": {
            "html": {
                "tag": "input",
                "label": "Nueva Foto",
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
                        "exist_file": [
                            true
                        ],
                        "max_size_file": [
                            {
                                "max_size_file": 2097152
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
                                "format_name_file": "^[a-zA-Z0-9_-]{0,150}\\.(jpg|jpeg)$"
                            }
                        ]
                    },
                    "EDIT": {
                        "max_size_file": [
                            {
                                "max_size_file": 2097152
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
                                "format_name_file": "^[a-zA-Z0-9_-]{0,150}\\.(jpg|jpeg)$"
                            }
                        ]
                    }
                }
            }
        }
    },
    "columnasamostrar": [
        "dni",
        "nombre_persona",
        "foto_persona"
    ],
    "mostrarespecial": [
        "foto_persona"
    ]
};
/**
 * Entidad `persona`.
 *
 * Solo declara su estructura; formularios, validaciones, tabla, relaciones y
 * acciones se heredan de `General_Entity_Class` + `EntityHelper`.
 * @class
 * @extends General_Entity_Class
 */

class persona extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_persona, esTest);
    }
}

/**
 * Validates that the entered birth date is a real date in dd/mm/yyyy format.
 * @returns {boolean|string} True when valid or empty; otherwise the date error code.
 */
persona.prototype.personalize_fechaNacimiento_persona = function() {
    const input = document.getElementById('fechaNacimiento_persona');
    if (!input || !input.value) return true;

    const fecha = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(input.value);
    if (!fecha) return 'fechaNacimiento_persona_valid_ko';

    const dia = Number(fecha[1]);
    const mes = Number(fecha[2]);
    const anio = Number(fecha[3]);
    const fechaNacimiento = new Date(anio, mes - 1, dia);

    return fechaNacimiento.getFullYear() === anio &&
        fechaNacimiento.getMonth() === mes - 1 &&
        fechaNacimiento.getDate() === dia
        ? true
        : 'fechaNacimiento_persona_valid_ko';
};

/**
 * Validates the checksum letter of a Spanish DNI.
 * @returns {boolean|string} True when valid or empty; otherwise the DNI error code.
 */
persona.prototype.personalize_dni = function() {
    const input = document.getElementById('dni');
    if (!input || !input.value) return true;

    const valor = input.value.trim().toUpperCase();

    if (!/^[0-9]{8}[A-Z]$/.test(valor)) {
        // Un formato inválido no debe llegar al cálculo de la letra.
        return 'dni_format_ko';
    }

    const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
    const numero = parseInt(valor.substring(0, 8), 10);
    const letraCalculada = letras.charAt(numero % 23);

    if (valor.charAt(8) !== letraCalculada) {
        return 'dni_personalized_ko';
    }

    return true;
};

persona.prototype.personalize_fechaNacimiento_persona = function() {
    const input = document.getElementById('fechaNacimiento_persona');
    if (!input || !input.value) return true;

    let month = parseInt(input.value.substring(3, 5));
    let day = parseInt(input.value.substring(0, 2));

    if (
        (month ==  1 && day > 31) ||
        (month ==  2 && day > 28) ||
        (month ==  3 && day > 31) ||
        (month ==  4 && day > 30) ||
        (month ==  5 && day > 31) ||
        (month ==  6 && day > 30) ||
        (month ==  7 && day > 31) ||
        (month ==  8 && day > 31) ||
        (month ==  9 && day > 30) ||
        (month == 10 && day > 31) ||
        (month == 11 && day > 30) ||
        (month == 12 && day > 31) ||
        (month > 12)
    ) {
        return 'fechaNacimiento_persona_personalized_ko';
    }

    return true;
};

/**
 * Validates that a Spanish phone number starts with 6–9.
 * @returns {boolean|string} True when valid or empty; otherwise the phone error code.
 */
persona.prototype.personalize_telefono_persona = function() {
    const input = document.getElementById('telefono_persona');
    if (!input || !input.value) return true;

    return /^[6-9][0-9]{8}$/.test(input.value)
        ? true
        : 'telefono_persona_personalized_ko';
};

/**
 * Validates the email address with stricter local-part and domain rules.
 * @returns {boolean|string} True when valid or empty; otherwise the email error code.
 */
persona.prototype.personalize_email_persona = function() {
    const input = document.getElementById('email_persona');
    if (!input || !input.value) return true;

    const emailPattern = /^(?!\.)(?!.*\.\.)[a-zA-Z0-9_%+-]+(?:\.[a-zA-Z0-9_%+-]+)*@(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}$/;
    return emailPattern.test(input.value)
        ? true
        : 'email_persona_personalized_ko';
};

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('persona', persona);
else entornoRegistro.persona = persona;
