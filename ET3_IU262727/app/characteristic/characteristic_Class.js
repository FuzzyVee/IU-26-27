/**
 * `characteristic` — clase ET3 declarativa para el backend JRIARQ.
 *
 * Origen en `JRIARQ-main/JRIARQ-main/JRIBack`:
 *   app/characteristic/characteristic_CONTROLLER.php
 *   app/characteristic/characteristic_SERVICE.php
 *   app/characteristic/characteristic_MODEL.php
 *
 * Características de los programas y su documentación adjunta.
 *
 * NOTA: El backend declara el campo de destino como 'characteristic' en $this->files, pero la API expone 'file_characteristic' en listaAtributos.
 * Solo declara su esquema; formularios, validaciones, tabla y acciones se
 * heredan de `General_Entity_Class` + `EntityHelper`.
 */
class characteristic extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(
            'characteristic',
            [
            {
                name: 'id_characteristic',
                label: 'ID Característica',
                type: 'text',
                isPK: true,
                isAutoincrement: true,
                rules: { ADD: { max_size: 11, format: '^[0-9]+$' }, EDIT: { min_size: 1, max_size: 11, format: '^[0-9]+$' }, SEARCH: { max_size: 11, format: '^[0-9]+$' } }
            },
            {
                name: 'name_characteristic',
                label: 'Nombre',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 60 }, EDIT: { min_size: 1, max_size: 60 }, SEARCH: { max_size: 60 } }
            },
            {
                name: 'description_characteristic',
                label: 'Descripción',
                type: 'textarea',
                rules: { ADD: { min_size: 1, max_size: 200 }, EDIT: { min_size: 1, max_size: 200 }, SEARCH: { max_size: 200 } }
            },
            {
                name: 'data_type_characteristic',
                label: 'Tipo de dato',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 30 }, EDIT: { min_size: 1, max_size: 30 }, SEARCH: { max_size: 30 } }
            },
            {
                name: 'category_characteristic',
                label: 'Categoría',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 30 }, EDIT: { min_size: 1, max_size: 30 }, SEARCH: { max_size: 30 } }
            },
            {
                name: 'bibref_characteristic',
                label: 'Referencia bibliográfica',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 100 }, EDIT: { min_size: 1, max_size: 100 }, SEARCH: { max_size: 100 } }
            },
            {
                name: 'file_characteristic',
                label: 'Fichero',
                type: 'text',
                rules: { SEARCH: { max_size: 150 } }
            },
            {
                name: 'nuevo_file_characteristic',
                label: 'Nuevo fichero',
                type: 'file',
                rules: { ADD: { max_size_file: 200000, type_file: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'], format_name_file: '^[A-Za-z0-9._-]{1,150}\\.(pdf|doc|docx)$' }, EDIT: { max_size_file: 200000, type_file: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'], format_name_file: '^[A-Za-z0-9._-]{1,150}\\.(pdf|doc|docx)$' } }
            }
            ],
            ['id_characteristic', 'name_characteristic', 'category_characteristic', 'file_characteristic'],
            ['file_characteristic'],
            esTest
        );
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('characteristic', characteristic);
else entornoRegistro.characteristic = characteristic;
