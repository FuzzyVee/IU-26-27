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
class area extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(
            'area',                         // nombreentidad / controlador / tabla
            [
                {
                    name: 'id_area',         // atributo id_area
                    label: 'ID Área',
                    type: 'text',            // html.tag=input, html.type=text
                    isPK: true,              // db.is_pk
                    isAutoincrement: true,   // db.is_autoincrement
                    rules: {                 // rules.validations por acción
                        ADD: { max_size: 11, format: '^[0-9]+$' },
                        EDIT: { min_size: 1, max_size: 11, format: '^[0-9]+$' },
                        SEARCH: { max_size: 11, format: '^[0-9]+$' }
                    }
                },
                {
                    name: 'nombre_area',     // atributo nombre_area
                    label: 'Nombre Área',
                    type: 'text',            // html.tag=input, html.type=text
                    rules: {                 // db type string; SQL varchar(60); NOT NULL
                        ADD: { min_size: 1, max_size: 60 }, // backend exige no-null; longitud real varchar(60)
                        EDIT: { min_size: 1, max_size: 60 }, // backend `notnull` + esquema real
                        SEARCH: { max_size: 60 }
                    }
                }
            ],                               // fields
            ['id_area', 'nombre_area'],      // columnasamostrar
            [],                              // mostrarespecial
            esTest                           // constructor esTest
        );
    }
}

// Registro automático en el menú dinámico `RegistroEntidades`.
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('area', area);
else entornoRegistro.area = area;
