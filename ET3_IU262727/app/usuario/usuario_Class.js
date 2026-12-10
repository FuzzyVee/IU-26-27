/**
 * Entidad 'usuario'.
 * Solo declara su esquema; hereda todo de General_Entity_Class.
 * Añade `validarLetraDNI` (DNI/NIE mod 23), activada por `personalized: 'validarLetraDNI'`.
 * `id_rol` es clave foránea a `rol` (`referenceEntity`, `optionLabel: 'rol_name'`).
 * @memberof usuario
 */

const estructura_usuario = {
    "entity": "usuario",
    "attributes": {
        "dni": {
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
                            "^([0-9]{8}[A-Za-z]|[XYZxyz][0-9]{7}[A-Za-z])$"
                        ],
                        "personalized": [
                            "validarLetraDNI"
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
                            "^([0-9]{8}[A-Za-z]|[XYZxyz][0-9]{7}[A-Za-z])$"
                        ],
                        "personalized": [
                            "validarLetraDNI"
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
                            "validarLetraDNI"
                        ]
                    }
                }
            }
        },
        "usuario": {
            "html": {
                "tag": "input",
                "label": "Usuario",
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
                            "^[a-zA-Z0-9]+$"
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
                            "^[a-zA-Z0-9]+$"
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            45
                        ],
                        "exp_reg": [
                            "^[a-zA-Z0-9]*$"
                        ]
                    }
                }
            }
        },
        "id_rol": {
            "html": {
                "tag": "select",
                "label": "Rol Asignado",
                "options": []
            },
            "db": {
                "is_fk": true,
                "reference_entity": "rol",
                "option_label": "rol_name",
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
                        ]
                    }
                }
            }
        },
        "contrasena": {
            "html": {
                "tag": "input",
                "label": "Contrasena",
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
                            8
                        ],
                        "max_size": [
                            45
                        ],
                        "exp_reg": [
                            "^[a-zA-Z0-9]+$"
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            8
                        ],
                        "max_size": [
                            45
                        ],
                        "exp_reg": [
                            "^[a-zA-Z0-9]+$"
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            45
                        ],
                        "exp_reg": [
                            "^[a-zA-Z0-9]*$"
                        ]
                    }
                }
            }
        }
    },
    "columnasamostrar": [
        "dni",
        "usuario",
        "id_rol"
    ],
    "mostrarespecial": []
};
/**
 * Entidad `usuario`.
 *
 * Solo declara su estructura; formularios, validaciones, tabla, relaciones y
 * acciones se heredan de `General_Entity_Class` + `EntityHelper`.
 * @class
 * @extends General_Entity_Class
 */

class usuario extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_usuario, esTest);
    }
}

/**
 * Validates the checksum letter and structure of a Spanish DNI or NIE.
 * @returns {boolean|string} True when valid or empty; otherwise the DNI error code.
 */
usuario.prototype.validarLetraDNI = function() {
    const input = document.getElementById('dni');
    if (!input || !input.value) return true;

    const valor = input.value.trim().toUpperCase();

    if (valor.length !== 9) {
        return true;
    }

    // Validar estructura: DNI NIE
    const regexNIF =/^([0-9]{8}[A-Z]|[XYZ][0-9]{7}[A-Z])$/;
    if (!regexNIF.test(valor)) {
        return 'dni_format_ko';
    }

    // Convertir la letra inicial del NIE a su número equivalente
    let numeroStr = valor.substring(0, 8)
        .replace(/^X/, '0')
        .replace(/^Y/, '1')
        .replace(/^Z/, '2');

    // Algoritmo Módulo 23 DNI
    const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
    const numero = parseInt(numeroStr, 10);
    const letraCalculada = letras.charAt(numero % 23);

    // Comprobar si la letra final coincide
    if (valor.charAt(8) !== letraCalculada) {
        return 'dni_personalized_ko';
    }

    return true;
};

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('usuario', usuario);
else entornoRegistro.usuario = usuario;
