/**
 * `articulo` — clase ET3 declarativa para el backend JRIARQ.
 *
 * Origen en `JRIARQ-main/JRIARQ-main/JRIBack`:
 *   app/articulo/articulo_CONTROLLER.php
 *   app/articulo/articulo_SERVICE.php
 *   app/articulo/articulo_MODEL.php
 *
 * Artículos: metadatos de publicación y PDF del artículo.
 *
 * Solo declara su esquema; formularios, validaciones, tabla y acciones se
 * heredan de `General_Entity_Class` + `EntityHelper`.
 */
class articulo extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(
            'articulo',
            [
            {
                name: 'CodigoA',
                label: 'Código',
                type: 'text',
                isPK: true,
                isAutoincrement: true,
                rules: { ADD: { max_size: 11, format: '^[0-9]+$' }, EDIT: { min_size: 1, max_size: 11, format: '^[0-9]+$' }, SEARCH: { max_size: 11, format: '^[0-9]+$' } }
            },
            {
                name: 'AutoresA',
                label: 'Autores',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 200 }, EDIT: { min_size: 1, max_size: 200 }, SEARCH: { max_size: 200 } }
            },
            {
                name: 'TituloA',
                label: 'Título',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 200 }, EDIT: { min_size: 1, max_size: 200 }, SEARCH: { max_size: 200 } }
            },
            {
                name: 'TituloR',
                label: 'Título de la revista',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 200 }, EDIT: { min_size: 1, max_size: 200 }, SEARCH: { max_size: 200 } }
            },
            {
                name: 'ISSN',
                label: 'ISSN',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 20 }, EDIT: { min_size: 1, max_size: 20 }, SEARCH: { max_size: 20 } }
            },
            {
                name: 'VolumenR',
                label: 'Volumen',
                type: 'text',
                rules: { ADD: { max_size: 10 }, EDIT: { max_size: 10 }, SEARCH: { max_size: 10 } }
            },
            {
                name: 'PagIniA',
                label: 'Página inicial',
                type: 'text',
                rules: { ADD: { max_size: 10 }, EDIT: { max_size: 10 }, SEARCH: { max_size: 10 } }
            },
            {
                name: 'PagFinA',
                label: 'Página final',
                type: 'text',
                rules: { ADD: { max_size: 10 }, EDIT: { max_size: 10 }, SEARCH: { max_size: 10 } }
            },
            {
                name: 'FechaPublicacionR',
                label: 'Fecha de publicación',
                type: 'text',
                datePicker: true,
                rules: { ADD: { max_size: 10 }, EDIT: { max_size: 10 }, SEARCH: { max_size: 10 } }
            },
            {
                name: 'FicheropdfA',
                label: 'PDF del artículo',
                type: 'text',
                rules: { SEARCH: { max_size: 150 } }
            },
            {
                name: 'nuevo_FicheropdfA',
                label: 'Nuevo PDF',
                type: 'file',
                rules: { ADD: { max_size_file: 5000000, type_file: ['application/pdf'], format_name_file: '^[A-Za-z0-9._-]{1,150}\\.(pdf)$' }, EDIT: { max_size_file: 5000000, type_file: ['application/pdf'], format_name_file: '^[A-Za-z0-9._-]{1,150}\\.(pdf)$' } }
            },
            {
                name: 'EstadoA',
                label: 'Estado',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 20 }, EDIT: { min_size: 1, max_size: 20 }, SEARCH: { max_size: 20 } }
            }
            ],
            ['CodigoA', 'TituloA', 'AutoresA', 'EstadoA', 'FicheropdfA'],
            ['FicheropdfA'],
            esTest
        );
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('articulo', articulo);
else entornoRegistro.articulo = articulo;
