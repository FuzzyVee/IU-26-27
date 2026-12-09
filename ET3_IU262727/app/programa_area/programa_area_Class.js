/**
 * `programa_area` — clase ET3 declarativa para el backend JRIARQ.
 *
 * Origen en `JRIARQ-main/JRIARQ-main/JRIBack`:
 *   app/programa_area/programa_area_CONTROLLER.php
 *   app/programa_area/programa_area_SERVICE.php
 *   app/programa_area/programa_area_MODEL.php
 *
 * Tabla de relación N:M entre programa y area.
 *
 * Solo declara su esquema; formularios, validaciones, tabla y acciones se
 * heredan de `General_Entity_Class` + `EntityHelper`.
 */

const estructura_programa_area = {
    "entity": "programa_area",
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
        "id_area": {
            "html": {
                "tag": "select",
                "label": "Área"
            },
            "db": {
                "is_pk": true,
                "is_fk": true,
                "reference_entity": "area",
                "reference_key": "id_area",
                "option_label": "nombre_area",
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
        "id_area"
    ],
    "mostrarespecial": []
};
/**
 * Entidad `programa_area`.
 *
 * Solo declara su estructura; formularios, validaciones, tabla, relaciones y
 * acciones se heredan de `General_Entity_Class` + `EntityHelper`.
 * @class
 * @extends General_Entity_Class
 */

class programa_area extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_programa_area, esTest);
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('programa_area', programa_area);
else entornoRegistro.programa_area = programa_area;
