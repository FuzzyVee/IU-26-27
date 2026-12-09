/**
 * `project` — clase ET3 declarativa para el backend JRIARQ.
 *
 * Origen en `JRIARQ-main/JRIARQ-main/JRIBack`:
 *   app/project/project_CONTROLLER.php
 *   app/project/project_SERVICE.php
 *   app/project/project_MODEL.php
 *
 * Proyectos con fechas, responsable y documento adjunto.
 *
 * Solo declara su esquema; formularios, validaciones, tabla y acciones se
 * heredan de `General_Entity_Class` + `EntityHelper`.
 */
class project extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(
            'project',
            [
            {
                name: 'id_project',
                label: 'ID Proyecto',
                type: 'text',
                isPK: true,
                isAutoincrement: true,
                rules: { ADD: { max_size: 11, format: '^[0-9]+$' }, EDIT: { min_size: 1, max_size: 11, format: '^[0-9]+$' }, SEARCH: { max_size: 11, format: '^[0-9]+$' } }
            },
            {
                name: 'name_project',
                label: 'Nombre',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 60 }, EDIT: { min_size: 1, max_size: 60 }, SEARCH: { max_size: 60 } }
            },
            {
                name: 'start_date_project',
                label: 'Fecha inicio',
                type: 'text',
                datePicker: true,
                rules: { ADD: { min_size: 1, max_size: 10, format: '^[0-9]{2}/[0-9]{2}/[0-9]{4}$' }, EDIT: { min_size: 1, max_size: 10, format: '^[0-9]{2}/[0-9]{2}/[0-9]{4}$' }, SEARCH: { max_size: 10, format: '^[0-9]{2}/[0-9]{2}/[0-9]{4}$' } }
            },
            {
                name: 'end_date_project',
                label: 'Fecha fin',
                type: 'text',
                datePicker: true,
                rules: { ADD: { min_size: 1, max_size: 10, format: '^[0-9]{2}/[0-9]{2}/[0-9]{4}$' }, EDIT: { min_size: 1, max_size: 10, format: '^[0-9]{2}/[0-9]{2}/[0-9]{4}$' }, SEARCH: { max_size: 10, format: '^[0-9]{2}/[0-9]{2}/[0-9]{4}$' } }
            },
            {
                name: 'responsable_project',
                label: 'Responsable',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 60 }, EDIT: { min_size: 1, max_size: 60 }, SEARCH: { max_size: 60 } }
            },
            {
                name: 'organization_project',
                label: 'Organización',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 60 }, EDIT: { min_size: 1, max_size: 60 }, SEARCH: { max_size: 60 } }
            },
            {
                name: 'description_project',
                label: 'Descripción',
                type: 'textarea',
                rules: { ADD: { min_size: 1, max_size: 300 }, EDIT: { min_size: 1, max_size: 300 }, SEARCH: { max_size: 300 } }
            },
            {
                name: 'file_project',
                label: 'Documento del proyecto',
                type: 'text',
                rules: { SEARCH: { max_size: 150 } }
            },
            {
                name: 'nuevo_file_project',
                label: 'Nuevo documento',
                type: 'file',
                rules: { ADD: { max_size_file: 2000000, type_file: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'], format_name_file: '^[A-Za-z0-9._-]{1,150}\\.(pdf|doc|docx)$' }, EDIT: { max_size_file: 2000000, type_file: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'], format_name_file: '^[A-Za-z0-9._-]{1,150}\\.(pdf|doc|docx)$' } }
            },
            {
                name: 'code_project',
                label: 'Código',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 30 }, EDIT: { min_size: 1, max_size: 30 }, SEARCH: { max_size: 30 } }
            },
            {
                name: 'acronym_project',
                label: 'Acrónimo',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 20 }, EDIT: { min_size: 1, max_size: 20 }, SEARCH: { max_size: 20 } }
            },
            {
                name: 'id_sampling_methodology',
                label: 'ID Metodología de muestreo',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 11, format: '^[0-9]+$' }, EDIT: { min_size: 1, max_size: 11, format: '^[0-9]+$' }, SEARCH: { max_size: 11, format: '^[0-9]+$' } }
            }
            ],
            ['id_project', 'name_project', 'responsable_project', 'code_project', 'file_project'],
            ['file_project'],
            esTest
        );
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('project', project);
else entornoRegistro.project = project;
