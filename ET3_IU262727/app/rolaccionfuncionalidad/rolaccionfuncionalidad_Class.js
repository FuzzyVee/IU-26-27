/**
 * Entidad 'rolaccionfuncionalidad'.
 * Solo declara su esquema; hereda todo de General_Entity_Class (AbstractEntidad + EntityHelper):
 * validaciones por campo/acción (incl. `personalized` por flag), submit, formularios, tabla.
 * No hace falta reescribir lo que extiende.
 * @memberof rolaccionfuncionalidad
 */

const estructura_rolaccionfuncionalidad = {
    "entity": "rolaccionfuncionalidad",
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
                            9
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            9
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            9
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
                            9
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            9
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            9
                        ]
                    }
                }
            }
        },
        "id_rol": {
            "html": {
                "tag": "select",
                "label": "ID Rol",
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
                            9
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            9
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            9
                        ]
                    }
                }
            }
        }
    },
    "columnasamostrar": [
        "id_funcionalidad",
        "id_accion",
        "id_rol"
    ],
    "mostrarespecial": []
};
/**
 * Entidad `rolaccionfuncionalidad`.
 *
 * Solo declara su estructura; formularios, validaciones, tabla, relaciones y
 * acciones se heredan de `General_Entity_Class` + `EntityHelper`.
 * @class
 * @extends General_Entity_Class
 */

class rolaccionfuncionalidad extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_rolaccionfuncionalidad, esTest);
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('rolaccionfuncionalidad', rolaccionfuncionalidad);
else entornoRegistro.rolaccionfuncionalidad = rolaccionfuncionalidad;
