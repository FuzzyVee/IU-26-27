/**
 * `area` — clase dinámica ET3 para el backend JRIARQ real.
 *
 * Origen comprobado en `JRIARQ-main/JRIBack`:
 *   app/area/area_CONTROLLER.php
 *   app/area/area_SERVICE.php   (`listaAtributos`, `notnull`, `crearModelOne('area')`)
 *   app/area/area_MODEL.php     (`tabla=area`, `clave=id_area`, `autoincrement=id_area`)
 *   bd/ARQJRI.sql               (`id_area`, `nombre_area`)
 *
 * Backend `appServiceBase`, `FormData`, `form_iu`, `controlador=area`.
 * Acciones: `ADD`, `EDIT`, `DELETE`, `SEARCH`, `SHOWCURRENT`, `CREATEFORMAL` sólo UI;
 * backend persistente real: `ADD`, `EDIT`, `DELETE`, `SEARCH`, `SEARCH_BY`.
 *
 * Follows `entidad_estructura.js`: información en `fields` (html/db/rules) +
 * columnas; toda la gestión se hereda de `General_Entity_Class`.
 */

const estructura_area = {
    "entity": "area",
    "attributes": {
        "id_area": {
            "html": {
                "tag": "input",
                "label": "ID Área",
                "type": "text"
            },
            "db": {
                "is_pk": true,
                "is_autoincrement": true,
                "type": [
                    "int"
                ],
                "is_null": {
                    "ADD": true,
                    "EDIT": false,
                    "SEARCH": true
                }
            },
            "rules": {
                "validations": {
                    "ADD": {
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
        "nombre_area": {
            "html": {
                "tag": "input",
                "label": "Nombre Área",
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
        }
    },
    "columnasamostrar": [
        "id_area",
        "nombre_area"
    ],
    "mostrarespecial": []
};
/**
 * Entidad `area`.
 *
 * Solo declara su estructura; formularios, validaciones, tabla, relaciones y
 * acciones se heredan de `General_Entity_Class` + `EntityHelper`.
 * @class
 * @extends General_Entity_Class
 */

class area extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_area, esTest);
    }
}

// Registro automático en el menú dinámico `RegistroEntidades`.
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('area', area);
else entornoRegistro.area = area;
