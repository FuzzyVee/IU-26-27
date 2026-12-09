/**
 * `programa_etiqueta` — clase ET3 declarativa para el backend JRIARQ.
 *
 * Origen en `JRIARQ-main/JRIARQ-main/JRIBack`:
 *   app/programa_etiqueta/programa_etiqueta_CONTROLLER.php
 *   app/programa_etiqueta/programa_etiqueta_SERVICE.php
 *   app/programa_etiqueta/programa_etiqueta_MODEL.php
 *
 * Tabla de relación N:M entre programa y etiqueta.
 *
 * Solo declara su esquema; formularios, validaciones, tabla y acciones se
 * heredan de `General_Entity_Class` + `EntityHelper`.
 */

const estructura_programa_etiqueta = {
    "entity": "programa_etiqueta",
    "attributes": {
        "id_programa": {
            "html": {
                "tag": "select",
                "label": "Programa"
            },
            "db": {
                "is_pk": true,
                "is_fk": true,
                "reference_entity": "programa",
                "reference_key": "id_programa",
                "option_label": "nombre_programa",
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
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            11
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
        "id_etiqueta": {
            "html": {
                "tag": "select",
                "label": "Etiqueta"
            },
            "db": {
                "is_pk": true,
                "is_fk": true,
                "reference_entity": "etiqueta",
                "reference_key": "id_etiqueta",
                "option_label": "nombre_etiqueta",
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
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            11
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            11
                        ]
                    }
                }
            }
        }
    },
    "columnasamostrar": [
        "id_programa",
        "id_etiqueta"
    ],
    "mostrarespecial": []
};
/**
 * Entidad `programa_etiqueta`.
 *
 * Solo declara su estructura; formularios, validaciones, tabla, relaciones y
 * acciones se heredan de `General_Entity_Class` + `EntityHelper`.
 * @class
 * @extends General_Entity_Class
 */

class programa_etiqueta extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_programa_etiqueta, esTest);
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('programa_etiqueta', programa_etiqueta);
else entornoRegistro.programa_etiqueta = programa_etiqueta;
