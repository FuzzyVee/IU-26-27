/**
 * `Montse_aportacion` — clase ET3 declarativa para el backend JRIARQ.
 *
 * Origen en `JRIARQ-main/JRIARQ-main/JRIBack`:
 *   app/Montse_aportacion/Montse_aportacion_CONTROLLER.php
 *   app/Montse_aportacion/Montse_aportacion_SERVICE.php
 *   app/Montse_aportacion/Montse_aportacion_MODEL.php
 *
 * Aportaciones asociadas a un proceso y a una ubicación.
 *
 * Solo declara su esquema; formularios, validaciones, tabla y acciones se
 * heredan de `General_Entity_Class` + `EntityHelper`.
 */
class Montse_aportacion extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(
            'Montse_aportacion',
            [
            {
                name: 'aportacion_id',
                label: 'ID Aportación',
                type: 'text',
                isPK: true,
                isAutoincrement: true,
                rules: { ADD: { max_size: 11, format: '^[0-9]+$' }, EDIT: { min_size: 1, max_size: 11, format: '^[0-9]+$' }, SEARCH: { max_size: 11, format: '^[0-9]+$' } }
            },
            {
                name: 'aportacion_site',
                label: 'Ubicación',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 60 }, EDIT: { min_size: 1, max_size: 60 }, SEARCH: { max_size: 60 } }
            },
            {
                name: 'aportacion_owner',
                label: 'Autor',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 60 }, EDIT: { min_size: 1, max_size: 60 }, SEARCH: { max_size: 60 } }
            },
            {
                name: 'aportacion_date',
                label: 'Fecha',
                type: 'text',
                datePicker: true,
                rules: { ADD: { min_size: 1, max_size: 10, format: '^[0-9]{2}/[0-9]{2}/[0-9]{4}$' }, EDIT: { min_size: 1, max_size: 10, format: '^[0-9]{2}/[0-9]{2}/[0-9]{4}$' }, SEARCH: { max_size: 10, format: '^[0-9]{2}/[0-9]{2}/[0-9]{4}$' } }
            },
            {
                name: 'proceso_id',
                label: 'Proceso',
                type: 'select',
                isFK: true,
                referenceEntity: 'Montse_proceso',
                referenceKey: 'proceso_id',
                optionLabel: 'proceso_name',
                rules: { ADD: { min_size: 1, max_size: 11 }, EDIT: { min_size: 1, max_size: 11 }, SEARCH: { max_size: 11 } }
            },
            {
                name: 'aportacion_value',
                label: 'Valor',
                type: 'textarea',
                rules: { ADD: { min_size: 1, max_size: 200 }, EDIT: { min_size: 1, max_size: 200 }, SEARCH: { max_size: 200 } }
            }
            ],
            ['aportacion_id', 'aportacion_site', 'aportacion_owner', 'aportacion_date', 'proceso_id'],
            [],
            esTest
        );
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('Montse_aportacion', Montse_aportacion);
else entornoRegistro.Montse_aportacion = Montse_aportacion;
