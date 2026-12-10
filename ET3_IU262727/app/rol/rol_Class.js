/**
 * Entidad 'rol'.
 * Solo declara su esquema; hereda todo de General_Entity_Class (AbstractEntidad + EntityHelper):
 * validaciones por campo/acción (incl. `personalized` por flag), submit, formularios, tabla.
 * No hace falta reescribir lo que extiende.
 * @memberof rol
 */

const estructura_rol = {
    "entity": "rol",
    "attributes": {
        "id_rol": {
            "html": {
                "tag": "input",
                "label": "ID Rol",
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
        "rol_name": {
            "html": {
                "tag": "input",
                "label": "Nombre Rol",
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
                            5
                        ],
                        "max_size": [
                            48
                        ],
                        "exp_reg": [
                            "^[a-zA-Z]+$"
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            5
                        ],
                        "max_size": [
                            48
                        ],
                        "exp_reg": [
                            "^[a-zA-Z]+$"
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            48
                        ],
                        "exp_reg": [
                            "^[a-zA-Z]+$"
                        ]
                    }
                }
            }
        },
        "rol_description": {
            "html": {
                "tag": "textarea",
                "label": "Descripcion Rol"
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
                            5
                        ],
                        "max_size": [
                            200
                        ],
                        "exp_reg": [
                            "^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s\\.,;:\\?!\\-]+$"
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            5
                        ],
                        "max_size": [
                            200
                        ],
                        "exp_reg": [
                            "^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s\\.,;:\\?!\\-]+$"
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            200
                        ]
                    }
                }
            }
        }
    },
    "columnasamostrar": [
        "id_rol",
        "rol_name",
        "rol_description"
    ],
    "mostrarespecial": []
};
/**
 * Entidad `rol`.
 *
 * Solo declara su estructura; formularios, validaciones, tabla, relaciones y
 * acciones se heredan de `General_Entity_Class` + `EntityHelper`.
 * @class
 * @extends General_Entity_Class
 */

class rol extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_rol, esTest);
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('rol', rol);
else entornoRegistro.rol = rol;
