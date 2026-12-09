/**
 * `programa_area` — clase ET3 declarativa para el backend JRIARQ.
 *
 * Origen en `JRIARQ-main/JRIARQ-main/JRIBack`:
 *   app/programa_area/programa_area_CONTROLLER.php
 *   app/programa_area/programa_area_SERVICE.php
 *   app/programa_area/programa_area_MODEL.php
 *
 * Tabla de relación N:M entre programa y area.
 *
 * Solo declara su esquema; formularios, validaciones, tabla y acciones se
 * heredan de `General_Entity_Class` + `EntityHelper`.
 */
class programa_area extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(
            'programa_area',
            [
            {
                name: 'id_programa',
                label: 'Programa',
                type: 'select',
                isPK: true,
                isFK: true,
                referenceEntity: 'programa',
                referenceKey: 'id_programa',
                optionLabel: 'nombre_programa',
                rules: { ADD: { min_size: 1, max_size: 11 }, EDIT: { min_size: 1, max_size: 11 }, SEARCH: { max_size: 11 } }
            },
            {
                name: 'id_area',
                label: 'Área',
                type: 'select',
                isPK: true,
                isFK: true,
                referenceEntity: 'area',
                referenceKey: 'id_area',
                optionLabel: 'nombre_area',
                rules: { ADD: { min_size: 1, max_size: 11 }, EDIT: { min_size: 1, max_size: 11 }, SEARCH: { max_size: 11 } }
            }
            ],
            ['id_programa', 'id_area'],
            [],
            esTest
        );
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('programa_area', programa_area);
else entornoRegistro.programa_area = programa_area;
