/**
 * `analysis_preparation` — clase ET3 declarativa para el backend JRIARQ.
 *
 * Origen en `JRIARQ-main/JRIARQ-main/JRIBack`:
 *   app/analysis_preparation/analysis_preparation_CONTROLLER.php
 *   app/analysis_preparation/analysis_preparation_SERVICE.php
 *   app/analysis_preparation/analysis_preparation_MODEL.php
 *
 * Preparación de análisis: datos descriptivos y fichero adjunto.
 *
 * NOTA: El backend declara el campo de destino como 'analysis_preparation' en $this->files, pero la API expone 'file_analysis_preparation' en listaAtributos.
 * Solo declara su esquema; formularios, validaciones, tabla y acciones se
 * heredan de `General_Entity_Class` + `EntityHelper`.
 */
class analysis_preparation extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(
            'analysis_preparation',
            [
            {
                name: 'id_analysis_preparation',
                label: 'ID Preparación',
                type: 'text',
                isPK: true,
                rules: { ADD: { min_size: 1, max_size: 11, format: '^[0-9]+$' }, EDIT: { min_size: 1, max_size: 11, format: '^[0-9]+$' }, SEARCH: { max_size: 11, format: '^[0-9]+$' } }
            },
            {
                name: 'name_analysis_preparation',
                label: 'Nombre',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 60 }, EDIT: { min_size: 1, max_size: 60 }, SEARCH: { max_size: 60 } }
            },
            {
                name: 'description_analysis_preparation',
                label: 'Descripción',
                type: 'textarea',
                rules: { ADD: { min_size: 1, max_size: 200 }, EDIT: { min_size: 1, max_size: 200 }, SEARCH: { max_size: 200 } }
            },
            {
                name: 'bib_analysis_preparation',
                label: 'Referencia bibliográfica',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 100 }, EDIT: { min_size: 1, max_size: 100 }, SEARCH: { max_size: 100 } }
            },
            {
                name: 'file_analysis_preparation',
                label: 'Fichero',
                type: 'text',
                rules: { SEARCH: { max_size: 150 } }
            },
            {
                name: 'nuevo_file_analysis_preparation',
                label: 'Nuevo fichero',
                type: 'file',
                rules: { ADD: { max_size_file: 2000000, type_file: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'], format_name_file: '^[A-Za-z0-9._-]{1,150}\\.(pdf|doc|docx)$' }, EDIT: { max_size_file: 2000000, type_file: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'], format_name_file: '^[A-Za-z0-9._-]{1,150}\\.(pdf|doc|docx)$' } }
            }
            ],
            ['id_analysis_preparation', 'name_analysis_preparation', 'file_analysis_preparation'],
            ['file_analysis_preparation'],
            esTest
        );
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('analysis_preparation', analysis_preparation);
else entornoRegistro.analysis_preparation = analysis_preparation;
