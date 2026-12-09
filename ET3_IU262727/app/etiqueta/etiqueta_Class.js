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
class etiqueta extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(
            'etiqueta',                     // nombreentidad / controlador / tabla
            [
                {
                    name: 'id_etiqueta',     // atributo id_etiqueta
                    label: 'ID Etiqueta',
                    type: 'text',
                    isPK: true,
                    isAutoincrement: true,
                    rules: {
                        ADD: { max_size: 11, format: '^[0-9]+$' },
                        EDIT: { min_size: 1, max_size: 11, format: '^[0-9]+$' },
                        SEARCH: { max_size: 11, format: '^[0-9]+$' }
                    }
                },
                {
                    name: 'nombre_etiqueta', // atributo nombre_etiqueta
                    label: 'Nombre Etiqueta',
                    type: 'text',
                    rules: {                 // SQL varchar(60); NOT NULL
                        ADD: { min_size: 1, max_size: 60 },
                        EDIT: { min_size: 1, max_size: 60 },
                        SEARCH: { max_size: 60 }
                    }
                }
            ],
            ['id_etiqueta', 'nombre_etiqueta'],
            [],
            esTest
        );
    }
}

// Registro automático en el menú dinámico `RegistroEntidades`.
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('etiqueta', etiqueta);
else entornoRegistro.etiqueta = etiqueta;
