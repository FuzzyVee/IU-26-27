/**
 * Entidad 'funcionalidad_accion'.
 * Solo declara su esquema; hereda todo de General_Entity_Class (AbstractEntidad + EntityHelper):
 * validaciones por campo/acción (incl. `personalized` por flag), submit, formularios, tabla.
 * No hace falta reescribir lo que extiende.
 * @memberof funcionalidad_accion
 */

const estructura_funcionalidad_accion = {
    "entity": "funcionalidad_accion",
    "attributes": {
        "id_funcionalidad": {
            "html": {
                "tag": "select",
                "label": "ID Funcionalidad",
                "options": []
            },
            "db": {
                "is_fk": true,
                "reference_entity": "funcionalidad",
                "option_label": "nombre_funcionalidad",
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
        "id_accion": {
            "html": {
                "tag": "select",
                "label": "ID Accion",
                "options": []
            },
            "db": {
                "is_fk": true,
                "reference_entity": "accion",
                "option_label": "nombre_accion",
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
        }
    },
    "columnasamostrar": [
        "id_funcionalidad",
        "id_accion"
    ],
    "mostrarespecial": []
};
/**
 * Entidad `funcionalidad_accion`.
 *
 * Solo declara su estructura; formularios, validaciones, tabla, relaciones y
 * acciones se heredan de `General_Entity_Class` + `EntityHelper`.
 * @class
 * @extends General_Entity_Class
 */

class funcionalidad_accion extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_funcionalidad_accion, esTest);
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('funcionalidad_accion', funcionalidad_accion);
else entornoRegistro.funcionalidad_accion = funcionalidad_accion;
