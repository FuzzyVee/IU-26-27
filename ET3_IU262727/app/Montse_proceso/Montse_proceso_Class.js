/**
 * `Montse_proceso` — clase ET3 declarativa para el backend JRIARQ.
 *
 * Origen en `JRIARQ-main/JRIARQ-main/JRIBack`:
 *   app/Montse_proceso/Montse_proceso_CONTROLLER.php
 *   app/Montse_proceso/Montse_proceso_SERVICE.php
 *   app/Montse_proceso/Montse_proceso_MODEL.php
 *
 * Procesos con documentación adjunta y fecha de aprobación.
 *
 * NOTA: El backend usa 'proceso_file' como nombre del input de subida en $this->files; el frontend usa la convención 'nuevo_proceso_file'.
 * Solo declara su esquema; formularios, validaciones, tabla y acciones se
 * heredan de `General_Entity_Class` + `EntityHelper`.
 */
class Montse_proceso extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(
            'Montse_proceso',
            [
            {
                name: 'proceso_id',
                label: 'ID Proceso',
                type: 'text',
                isPK: true,
                isAutoincrement: true,
                rules: { ADD: { max_size: 11, format: '^[0-9]+$' }, EDIT: { min_size: 1, max_size: 11, format: '^[0-9]+$' }, SEARCH: { max_size: 11, format: '^[0-9]+$' } }
            },
            {
                name: 'proceso_name',
                label: 'Nombre',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 60 }, EDIT: { min_size: 1, max_size: 60 }, SEARCH: { max_size: 60 } }
            },
            {
                name: 'proceso_description',
                label: 'Descripción',
                type: 'textarea',
                rules: { ADD: { min_size: 1, max_size: 200 }, EDIT: { min_size: 1, max_size: 200 }, SEARCH: { max_size: 200 } }
            },
            {
                name: 'proceso_owner',
                label: 'Responsable',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 60 }, EDIT: { min_size: 1, max_size: 60 }, SEARCH: { max_size: 60 } }
            },
            {
                name: 'proceso_category',
                label: 'Categoría',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 60 }, EDIT: { min_size: 1, max_size: 60 }, SEARCH: { max_size: 60 } }
            },
            {
                name: 'proceso_file',
                label: 'Fichero del proceso',
                type: 'text',
                rules: { SEARCH: { max_size: 150 } }
            },
            {
                name: 'nuevo_proceso_file',
                label: 'Nuevo fichero',
                type: 'file',
                rules: { ADD: { max_size_file: 5000000, type_file: ['application/pdf'], format_name_file: '^[A-Za-z0-9._-]{1,150}\\.(pdf)$' }, EDIT: { max_size_file: 5000000, type_file: ['application/pdf'], format_name_file: '^[A-Za-z0-9._-]{1,150}\\.(pdf)$' } }
            },
            {
                name: 'proceso_url',
                label: 'URL',
                type: 'text',
                rules: { ADD: { max_size: 200 }, EDIT: { max_size: 200 }, SEARCH: { max_size: 200 } }
            },
            {
                name: 'proceso_approved_date',
                label: 'Fecha de aprobación',
                type: 'text',
                datePicker: true,
                rules: { ADD: { max_size: 10, format: '^[0-9]{2}/[0-9]{2}/[0-9]{4}$' }, EDIT: { max_size: 10, format: '^[0-9]{2}/[0-9]{2}/[0-9]{4}$' }, SEARCH: { max_size: 10, format: '^[0-9]{2}/[0-9]{2}/[0-9]{4}$' } }
            },
            {
                name: 'proceso_status',
                label: 'Estado',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 30 }, EDIT: { min_size: 1, max_size: 30 }, SEARCH: { max_size: 30 } }
            }
            ],
            ['proceso_id', 'proceso_name', 'proceso_category', 'proceso_status', 'proceso_file'],
            ['proceso_file'],
            esTest
        );
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('Montse_proceso', Montse_proceso);
else entornoRegistro.Montse_proceso = Montse_proceso;
