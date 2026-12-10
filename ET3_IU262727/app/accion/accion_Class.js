/**
 * Entidad 'accion'.
 * Solo declara su esquema; hereda todo de General_Entity_Class (AbstractEntidad + EntityHelper):
 * validaciones por campo/acción (incl. `personalized` por flag), submit, formularios, tabla.
 * No hace falta reescribir lo que extiende.
 * @memberof accion
 */

const estructura_accion = {
    "entity": "accion",
    "attributes": {
        "id_accion": {
            "html": {
                "tag": "input",
                "label": "ID Accion",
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
        "nombre_accion": {
            "html": {
                "tag": "input",
                "label": "Nombre Accion",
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
        "descrip_accion": {
            "html": {
                "tag": "textarea",
                "label": "Descripcion Accion"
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
        "id_accion",
        "nombre_accion",
        "descrip_accion"
    ],
    "mostrarespecial": []
};
/**
 * Entidad `accion`.
 *
 * Solo declara su estructura; formularios, validaciones, tabla, relaciones y
 * acciones se heredan de `General_Entity_Class` + `EntityHelper`.
 * @class
 * @extends General_Entity_Class
 * @ignore
 */

class accion extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_accion, esTest);
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('accion', accion);
else entornoRegistro.accion = accion;
