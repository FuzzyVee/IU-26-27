/**
 * `field_entity` — clase ET3 declarativa para el backend JRIARQ.
 *
 * Origen en `JRIARQ-main/JRIARQ-main/JRIBack`:
 *   app/field_entity/field_entity_CONTROLLER.php
 *   app/field_entity/field_entity_SERVICE.php
 *   app/field_entity/field_entity_MODEL.php
 *
 * Metadatos de campos de formulario: cada campo pertenece a un formulario (form_entity).
 *
 * Solo declara su esquema; formularios, validaciones, tabla y acciones se
 * heredan de `General_Entity_Class` + `EntityHelper`.
 */
class field_entity extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(
            'field_entity',
            [
            {
                name: 'id_form_entity',
                label: 'Formulario',
                type: 'select',
                isFK: true,
                referenceEntity: 'form_entity',
                referenceKey: 'id_form_entity',
                optionLabel: 'name_entity',
                rules: { ADD: { min_size: 1, max_size: 11 }, EDIT: { min_size: 1, max_size: 11 }, SEARCH: { max_size: 11 } }
            },
            {
                name: 'id_field_entity',
                label: 'ID Campo',
                type: 'text',
                isPK: true,
                isAutoincrement: true,
                rules: { ADD: { max_size: 11, format: '^[0-9]+$' }, EDIT: { min_size: 1, max_size: 11, format: '^[0-9]+$' }, SEARCH: { max_size: 11, format: '^[0-9]+$' } }
            },
            {
                name: 'name_field_entity',
                label: 'Nombre del campo',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 50 }, EDIT: { min_size: 1, max_size: 50 }, SEARCH: { max_size: 50 } }
            },
            {
                name: 'primary_field_entity',
                label: '¿Es clave primaria?',
                type: 'select',
                options: ['SI', 'NO'],
                rules: { ADD: { min_size: 1, max_size: 2 }, EDIT: { min_size: 1, max_size: 2 }, SEARCH: { max_size: 2 } }
            },
            {
                name: 'autoincrement_field_entity',
                label: '¿Es autoincremental?',
                type: 'select',
                options: ['SI', 'NO'],
                rules: { ADD: { min_size: 1, max_size: 2 }, EDIT: { min_size: 1, max_size: 2 }, SEARCH: { max_size: 2 } }
            },
            {
                name: 'null_field_entity',
                label: '¿Admite nulos?',
                type: 'select',
                options: ['SI', 'NO'],
                rules: { ADD: { min_size: 1, max_size: 2 }, EDIT: { min_size: 1, max_size: 2 }, SEARCH: { max_size: 2 } }
            },
            {
                name: 'type_field_entity',
                label: 'Tipo',
                type: 'select',
                options: ['int', 'string', 'date', 'enum'],
                rules: { ADD: { min_size: 1, max_size: 6 }, EDIT: { min_size: 1, max_size: 6 }, SEARCH: { max_size: 6 } }
            },
            {
                name: 'max_length_field_entity',
                label: 'Longitud máxima',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 4, format: '^[0-9]+$' }, EDIT: { min_size: 1, max_size: 4, format: '^[0-9]+$' }, SEARCH: { max_size: 4, format: '^[0-9]+$' } }
            },
            {
                name: 'class_field_entity',
                label: 'Clase CSS',
                type: 'text',
                rules: { ADD: { max_size: 60 }, EDIT: { max_size: 60 }, SEARCH: { max_size: 60 } }
            },
            {
                name: 'on_blur_field_entity',
                label: 'Evento onblur',
                type: 'text',
                rules: { ADD: { max_size: 60 }, EDIT: { max_size: 60 }, SEARCH: { max_size: 60 } }
            }
            ],
            ['id_field_entity', 'id_form_entity', 'name_field_entity', 'type_field_entity', 'primary_field_entity'],
            [],
            esTest
        );
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('field_entity', field_entity);
else entornoRegistro.field_entity = field_entity;
