/**
 * `Montse_ubicacion` — clase ET3 declarativa para el backend JRIARQ.
 *
 * Origen en `JRIARQ-main/JRIARQ-main/JRIBack`:
 *   app/Montse_ubicacion/Montse_ubicacion_CONTROLLER.php
 *   app/Montse_ubicacion/Montse_ubicacion_SERVICE.php
 *   app/Montse_ubicacion/Montse_ubicacion_MODEL.php
 *
 * Ubicaciones con coordenadas y cuatro fotografías orientadas.
 *
 * NOTA: El backend usa el mismo nombre para el input de subida y el campo de la BD en $this->files; el frontend usa 'nuevo_' + campo.
 * Solo declara su esquema; formularios, validaciones, tabla y acciones se
 * heredan de `General_Entity_Class` + `EntityHelper`.
 */

const estructura_Montse_ubicacion = {
    "entity": "Montse_ubicacion",
    "attributes": {
        "id_site": {
            "html": {
                "tag": "input",
                "label": "ID Ubicación",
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
        "site_latitud": {
            "html": {
                "tag": "input",
                "label": "Latitud",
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
                            15
                        ],
                        "exp_reg": [
                            "^-?[0-9]+([.,][0-9]+)?$"
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            15
                        ],
                        "exp_reg": [
                            "^-?[0-9]+([.,][0-9]+)?$"
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            15
                        ],
                        "exp_reg": [
                            "^-?[0-9]+([.,][0-9]+)?$"
                        ]
                    }
                }
            }
        },
        "site_longitud": {
            "html": {
                "tag": "input",
                "label": "Longitud",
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
                            15
                        ],
                        "exp_reg": [
                            "^-?[0-9]+([.,][0-9]+)?$"
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            15
                        ],
                        "exp_reg": [
                            "^-?[0-9]+([.,][0-9]+)?$"
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            15
                        ],
                        "exp_reg": [
                            "^-?[0-9]+([.,][0-9]+)?$"
                        ]
                    }
                }
            }
        },
        "site_altitude": {
            "html": {
                "tag": "input",
                "label": "Altitud",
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
                            10
                        ],
                        "exp_reg": [
                            "^-?[0-9]+([.,][0-9]+)?$"
                        ]
                    },
                    "EDIT": {
                        "min_size": [
                            1
                        ],
                        "max_size": [
                            10
                        ],
                        "exp_reg": [
                            "^-?[0-9]+([.,][0-9]+)?$"
                        ]
                    },
                    "SEARCH": {
                        "max_size": [
                            10
                        ],
                        "exp_reg": [
                            "^-?[0-9]+([.,][0-9]+)?$"
                        ]
                    }
                }
            }
        },
        "site_locality": {
            "html": {
                "tag": "input",
                "label": "Localidad",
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
        },
        "site_north_photo": {
            "html": {
                "tag": "input",
                "label": "Foto norte",
                "type": "text"
            },
            "db": {
                "type": [
                    "string"
                ],
                "is_null": {
                    "ADD": true,
                    "EDIT": true,
                    "SEARCH": true
                }
            },
            "rules": {
                "validations": {
                    "SEARCH": {
                        "max_size": [
                            150
                        ]
                    }
                }
            }
        },
        "nuevo_site_north_photo": {
            "html": {
                "tag": "input",
                "label": "Nueva foto norte",
                "type": "file"
            },
            "db": {
                "type": [
                    "string"
                ],
                "is_null": {
                    "ADD": true,
                    "EDIT": true,
                    "SEARCH": true
                }
            },
            "rules": {
                "validations": {
                    "ADD": {
                        "max_size_file": [
                            {
                                "max_size_file": 500000
                            }
                        ],
                        "type_file": [
                            {
                                "type_file": [
                                    "image/jpeg"
                                ]
                            }
                        ],
                        "format_name_file": [
                            {
                                "format_name_file": "^[A-Za-z0-9._-]{1,150}\\.(jpg)$"
                            }
                        ]
                    },
                    "EDIT": {
                        "max_size_file": [
                            {
                                "max_size_file": 500000
                            }
                        ],
                        "type_file": [
                            {
                                "type_file": [
                                    "image/jpeg"
                                ]
                            }
                        ],
                        "format_name_file": [
                            {
                                "format_name_file": "^[A-Za-z0-9._-]{1,150}\\.(jpg)$"
                            }
                        ]
                    }
                }
            }
        },
        "site_south_photo": {
            "html": {
                "tag": "input",
                "label": "Foto sur",
                "type": "text"
            },
            "db": {
                "type": [
                    "string"
                ],
                "is_null": {
                    "ADD": true,
                    "EDIT": true,
                    "SEARCH": true
                }
            },
            "rules": {
                "validations": {
                    "SEARCH": {
                        "max_size": [
                            150
                        ]
                    }
                }
            }
        },
        "nuevo_site_south_photo": {
            "html": {
                "tag": "input",
                "label": "Nueva foto sur",
                "type": "file"
            },
            "db": {
                "type": [
                    "string"
                ],
                "is_null": {
                    "ADD": true,
                    "EDIT": true,
                    "SEARCH": true
                }
            },
            "rules": {
                "validations": {
                    "ADD": {
                        "max_size_file": [
                            {
                                "max_size_file": 500000
                            }
                        ],
                        "type_file": [
                            {
                                "type_file": [
                                    "image/jpeg"
                                ]
                            }
                        ],
                        "format_name_file": [
                            {
                                "format_name_file": "^[A-Za-z0-9._-]{1,150}\\.(jpg)$"
                            }
                        ]
                    },
                    "EDIT": {
                        "max_size_file": [
                            {
                                "max_size_file": 500000
                            }
                        ],
                        "type_file": [
                            {
                                "type_file": [
                                    "image/jpeg"
                                ]
                            }
                        ],
                        "format_name_file": [
                            {
                                "format_name_file": "^[A-Za-z0-9._-]{1,150}\\.(jpg)$"
                            }
                        ]
                    }
                }
            }
        },
        "site_east_photo": {
            "html": {
                "tag": "input",
                "label": "Foto este",
                "type": "text"
            },
            "db": {
                "type": [
                    "string"
                ],
                "is_null": {
                    "ADD": true,
                    "EDIT": true,
                    "SEARCH": true
                }
            },
            "rules": {
                "validations": {
                    "SEARCH": {
                        "max_size": [
                            150
                        ]
                    }
                }
            }
        },
        "nuevo_site_east_photo": {
            "html": {
                "tag": "input",
                "label": "Nueva foto este",
                "type": "file"
            },
            "db": {
                "type": [
                    "string"
                ],
                "is_null": {
                    "ADD": true,
                    "EDIT": true,
                    "SEARCH": true
                }
            },
            "rules": {
                "validations": {
                    "ADD": {
                        "max_size_file": [
                            {
                                "max_size_file": 500000
                            }
                        ],
                        "type_file": [
                            {
                                "type_file": [
                                    "image/jpeg"
                                ]
                            }
                        ],
                        "format_name_file": [
                            {
                                "format_name_file": "^[A-Za-z0-9._-]{1,150}\\.(jpg)$"
                            }
                        ]
                    },
                    "EDIT": {
                        "max_size_file": [
                            {
                                "max_size_file": 500000
                            }
                        ],
                        "type_file": [
                            {
                                "type_file": [
                                    "image/jpeg"
                                ]
                            }
                        ],
                        "format_name_file": [
                            {
                                "format_name_file": "^[A-Za-z0-9._-]{1,150}\\.(jpg)$"
                            }
                        ]
                    }
                }
            }
        },
        "site_west_photo": {
            "html": {
                "tag": "input",
                "label": "Foto oeste",
                "type": "text"
            },
            "db": {
                "type": [
                    "string"
                ],
                "is_null": {
                    "ADD": true,
                    "EDIT": true,
                    "SEARCH": true
                }
            },
            "rules": {
                "validations": {
                    "SEARCH": {
                        "max_size": [
                            150
                        ]
                    }
                }
            }
        },
        "nuevo_site_west_photo": {
            "html": {
                "tag": "input",
                "label": "Nueva foto oeste",
                "type": "file"
            },
            "db": {
                "type": [
                    "string"
                ],
                "is_null": {
                    "ADD": true,
                    "EDIT": true,
                    "SEARCH": true
                }
            },
            "rules": {
                "validations": {
                    "ADD": {
                        "max_size_file": [
                            {
                                "max_size_file": 500000
                            }
                        ],
                        "type_file": [
                            {
                                "type_file": [
                                    "image/jpeg"
                                ]
                            }
                        ],
                        "format_name_file": [
                            {
                                "format_name_file": "^[A-Za-z0-9._-]{1,150}\\.(jpg)$"
                            }
                        ]
                    },
                    "EDIT": {
                        "max_size_file": [
                            {
                                "max_size_file": 500000
                            }
                        ],
                        "type_file": [
                            {
                                "type_file": [
                                    "image/jpeg"
                                ]
                            }
                        ],
                        "format_name_file": [
                            {
                                "format_name_file": "^[A-Za-z0-9._-]{1,150}\\.(jpg)$"
                            }
                        ]
                    }
                }
            }
        }
    },
    "columnasamostrar": [
        "id_site",
        "site_locality",
        "site_north_photo",
        "site_south_photo",
        "site_east_photo",
        "site_west_photo"
    ],
    "mostrarespecial": [
        "site_north_photo",
        "site_south_photo",
        "site_east_photo",
        "site_west_photo"
    ]
};
/**
 * Entidad `Montse_ubicacion`.
 *
 * Solo declara su estructura; formularios, validaciones, tabla, relaciones y
 * acciones se heredan de `General_Entity_Class` + `EntityHelper`.
 * @class
 * @extends General_Entity_Class
 */

class Montse_ubicacion extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_Montse_ubicacion, esTest);
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('Montse_ubicacion', Montse_ubicacion);
else entornoRegistro.Montse_ubicacion = Montse_ubicacion;
