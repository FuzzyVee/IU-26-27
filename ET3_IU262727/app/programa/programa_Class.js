/**
 * `programa` — clase ET3 declarativa para el backend JRIARQ.
 *
 * Origen en `JRIARQ-main/JRIARQ-main/JRIBack`:
 *   app/programa/programa_CONTROLLER.php
 *   app/programa/programa_SERVICE.php
 *   app/programa/programa_MODEL.php
 *
 * Programas de intervención/evaluación con imagen y fichero asociados.
 *
 * Solo declara su esquema; formularios, validaciones, tabla y acciones se
 * heredan de `General_Entity_Class` + `EntityHelper`.
 */
class programa extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(
            'programa',
            [
            {
                name: 'id_programa',
                label: 'ID Programa',
                type: 'text',
                isPK: true,
                isAutoincrement: true,
                rules: { ADD: { max_size: 11, format: '^[0-9]+$' }, EDIT: { min_size: 1, max_size: 11, format: '^[0-9]+$' }, SEARCH: { max_size: 11, format: '^[0-9]+$' } }
            },
            {
                name: 'nombre_programa',
                label: 'Nombre',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 60 }, EDIT: { min_size: 1, max_size: 60 }, SEARCH: { max_size: 60 } }
            },
            {
                name: 'acronimo_programa',
                label: 'Acrónimo',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 20 }, EDIT: { min_size: 1, max_size: 20 }, SEARCH: { max_size: 20 } }
            },
            {
                name: 'nombre_original_programa',
                label: 'Nombre original',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 60 }, EDIT: { min_size: 1, max_size: 60 }, SEARCH: { max_size: 60 } }
            },
            {
                name: 'autor_programa',
                label: 'Autor',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 50 }, EDIT: { min_size: 1, max_size: 50 }, SEARCH: { max_size: 50 } }
            },
            {
                name: 'autor_original_programa',
                label: 'Autor original',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 50 }, EDIT: { min_size: 1, max_size: 50 }, SEARCH: { max_size: 50 } }
            },
            {
                name: 'ano_programa',
                label: 'Año',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 4, format: '^[0-9]+$' }, EDIT: { min_size: 1, max_size: 4, format: '^[0-9]+$' }, SEARCH: { max_size: 4, format: '^[0-9]+$' } }
            },
            {
                name: 'ano_original_programa',
                label: 'Año original',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 4, format: '^[0-9]+$' }, EDIT: { min_size: 1, max_size: 4, format: '^[0-9]+$' }, SEARCH: { max_size: 4, format: '^[0-9]+$' } }
            },
            {
                name: 'requisitos_programa',
                label: 'Requisitos',
                type: 'textarea',
                rules: { ADD: { min_size: 1, max_size: 300 }, EDIT: { min_size: 1, max_size: 300 }, SEARCH: { max_size: 300 } }
            },
            {
                name: 'poblacion_desde_programa',
                label: 'Población desde',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 2, format: '^[0-9]+$' }, EDIT: { min_size: 1, max_size: 2, format: '^[0-9]+$' }, SEARCH: { max_size: 2, format: '^[0-9]+$' } }
            },
            {
                name: 'poblacion_hasta_programa',
                label: 'Población hasta',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 2, format: '^[0-9]+$' }, EDIT: { min_size: 1, max_size: 2, format: '^[0-9]+$' }, SEARCH: { max_size: 2, format: '^[0-9]+$' } }
            },
            {
                name: 'unidad_poblacion',
                label: 'Unidad de población',
                type: 'select',
                options: ['MESES', 'AÑOS'],
                rules: { ADD: { min_size: 1, max_size: 5 }, EDIT: { min_size: 1, max_size: 5 }, SEARCH: { max_size: 5 } }
            },
            {
                name: 'tipo_programa',
                label: 'Tipo',
                type: 'select',
                options: ['EVALUACIÓN', 'INTERVENCIÓN', 'EVALUACIÓN E INTERVENCIÓN'],
                rules: { ADD: { min_size: 1, max_size: 30 }, EDIT: { min_size: 1, max_size: 30 }, SEARCH: { max_size: 30 } }
            },
            {
                name: 'tiempo_aplicacion_programa',
                label: 'Tiempo de aplicación (min)',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 4, format: '^[0-9]+$' }, EDIT: { min_size: 1, max_size: 4, format: '^[0-9]+$' }, SEARCH: { max_size: 4, format: '^[0-9]+$' } }
            },
            {
                name: 'descrip_interp_programa',
                label: 'Descripción e interpretación',
                type: 'textarea',
                rules: { ADD: { min_size: 1, max_size: 5000 }, EDIT: { min_size: 1, max_size: 5000 }, SEARCH: { max_size: 5000 } }
            },
            {
                name: 'fichero_programa',
                label: 'Fichero del programa',
                type: 'text',
                rules: { SEARCH: { max_size: 150 } }
            },
            {
                name: 'nuevo_fichero_programa',
                label: 'Nuevo fichero',
                type: 'file',
                rules: { ADD: { max_size_file: 200000, type_file: ['image/jpeg', 'image/jpg'], format_name_file: '^[A-Za-z0-9._-]{1,150}\\.(jpg)$' }, EDIT: { max_size_file: 200000, type_file: ['image/jpeg', 'image/jpg'], format_name_file: '^[A-Za-z0-9._-]{1,150}\\.(jpg)$' } }
            },
            {
                name: 'enlace_programa',
                label: 'Enlace',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 100 }, EDIT: { min_size: 1, max_size: 100 }, SEARCH: { max_size: 100 } }
            },
            {
                name: 'formato_programa',
                label: 'Formato',
                type: 'select',
                options: ['PAPEL', 'ELECTRÓNICO', 'PAPEL Y ELECTRÓNICO'],
                rules: { ADD: { min_size: 1, max_size: 25 }, EDIT: { min_size: 1, max_size: 25 }, SEARCH: { max_size: 25 } }
            },
            {
                name: 'modo_correccion_programa',
                label: 'Modo de corrección',
                type: 'select',
                options: ['PAPEL', 'ELECTRÓNICO', 'PAPEL Y ELECTRÓNICO'],
                rules: { ADD: { min_size: 1, max_size: 25 }, EDIT: { min_size: 1, max_size: 25 }, SEARCH: { max_size: 25 } }
            },
            {
                name: 'modo_aplicacion_programa',
                label: 'Modo de aplicación',
                type: 'select',
                options: ['INDIVIDUAL', 'COLECTIVO', 'INDIVIDUAL Y COLECTIVO'],
                rules: { ADD: { min_size: 1, max_size: 25 }, EDIT: { min_size: 1, max_size: 25 }, SEARCH: { max_size: 25 } }
            },
            {
                name: 'imagen_programa',
                label: 'Imagen del programa',
                type: 'text',
                rules: { SEARCH: { max_size: 150 } }
            },
            {
                name: 'nuevo_imagen_programa',
                label: 'Nueva imagen',
                type: 'file',
                rules: { ADD: { max_size_file: 200000, type_file: ['image/jpeg', 'image/jpg'], format_name_file: '^[A-Za-z0-9._-]{1,150}\\.(jpg)$' }, EDIT: { max_size_file: 200000, type_file: ['image/jpeg', 'image/jpg'], format_name_file: '^[A-Za-z0-9._-]{1,150}\\.(jpg)$' } }
            }
            ],
            ['id_programa', 'nombre_programa', 'acronimo_programa', 'autor_programa', 'imagen_programa'],
            ['fichero_programa', 'imagen_programa'],
            esTest
        );
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('programa', programa);
else entornoRegistro.programa = programa;
