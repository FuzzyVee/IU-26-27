/**
 * Entidad 'funcionalidad'.
 * Solo declara su esquema; hereda todo de General_Entity_Class (AbstractEntidad + EntityHelper):
 * validaciones por campo/acción (incl. `personalized` por flag), submit, formularios, tabla.
 * No hace falta reescribir lo que extiende.
 * @memberof funcionalidad
 */

const estructura_funcionalidad = {
    "entity": "funcionalidad",
    "attributes": {
        "id_funcionalidad": {
            "html": {
                "tag": "input",
                "label": "ID Funcionalidad",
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
        "nombre_funcionalidad": {
            "html": {
                "tag": "input",
                "label": "Nombre Funcionalidad",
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
                            "^[a-zA-ZñÑáéíóúÁÉÍÓÚ]+$"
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
                            "^[a-zA-ZñÑáéíóúÁÉÍÓÚ]+$"
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            48
                        ],
                        "exp_reg": [
                            "^[a-zA-ZñÑáéíóúÁÉÍÓÚ]+$"
                        ]
                    }
                }
            }
        },
        "descrip_funcionalidad": {
            "html": {
                "tag": "textarea",
                "label": "Descripcion Funcionalidad"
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
                        ],
                        "exp_reg": [
                            "^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s\\.,;:\\?!\\-]+$"
                        ]
                    }
                }
            }
        }
    },
    "columnasamostrar": [
        "id_funcionalidad",
        "nombre_funcionalidad",
        "descrip_funcionalidad"
    ],
    "mostrarespecial": []
};
/**
 * Entidad `funcionalidad`.
 *
 * Solo declara su estructura; formularios, validaciones, tabla, relaciones y
 * acciones se heredan de `General_Entity_Class` + `EntityHelper`.
 * @class
 * @extends General_Entity_Class
 */

class funcionalidad extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_funcionalidad, esTest);
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('funcionalidad', funcionalidad);
else entornoRegistro.funcionalidad = funcionalidad;
