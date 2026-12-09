/**
 * `etiqueta` — clase dinámica ET3 para el backend JRIARQ real.
 *
 * Origen comprobado en `JRIARQ-main/JRIBack`:
 *   app/etiqueta/etiqueta_CONTROLLER.php
 *   app/etiqueta/etiqueta_SERVICE.php   (`listaAtributos`, `notnull`, `crearModelOne('etiqueta')`)
 *   app/etiqueta/etiqueta_MODEL.php     (`tabla=etiqueta`, `clave=id_etiqueta`, `autoincrement=id_etiqueta`)
 *   bd/ARQJRI.sql                       (`id_etiqueta`, `nombre_etiqueta`)
 *
 * Backend `appServiceBase`, `FormData`, `form_iu`, `controlador=etiqueta`.
 * Acciones persistentes reales: `ADD`, `EDIT`, `DELETE`, `SEARCH`, `SEARCH_BY`.
 * Follows `entidad_estructura.js` + `General_Entity_Class`.
 */

const estructura_etiqueta = {
    "entity": "etiqueta",
    "attributes": {
        "id_etiqueta": {
            "html": {
                "tag": "input",
                "label": "ID Etiqueta",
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
        "nombre_etiqueta": {
            "html": {
                "tag": "input",
                "label": "Nombre Etiqueta",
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
        "id_etiqueta",
        "nombre_etiqueta"
    ],
    "mostrarespecial": []
};
/**
 * Entidad `etiqueta`.
 *
 * Solo declara su estructura; formularios, validaciones, tabla, relaciones y
 * acciones se heredan de `General_Entity_Class` + `EntityHelper`.
 * @class
 * @extends General_Entity_Class
 */

class etiqueta extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_etiqueta, esTest);
    }
}

// Registro automático en el menú dinámico `RegistroEntidades`.
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('etiqueta', etiqueta);
else entornoRegistro.etiqueta = etiqueta;
