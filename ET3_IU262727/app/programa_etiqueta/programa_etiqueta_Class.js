/**
 * `programa_etiqueta` — clase ET3 declarativa para el backend JRIARQ.
 *
 * Origen en `JRIARQ-main/JRIARQ-main/JRIBack`:
 *   app/programa_etiqueta/programa_etiqueta_CONTROLLER.php
 *   app/programa_etiqueta/programa_etiqueta_SERVICE.php
 *   app/programa_etiqueta/programa_etiqueta_MODEL.php
 *
 * Tabla de relación N:M entre programa y etiqueta.
 *
 * Solo declara su esquema; formularios, validaciones, tabla y acciones se
 * heredan de `General_Entity_Class` + `EntityHelper`.
 */
class programa_etiqueta extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(
            'programa_etiqueta',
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
                name: 'id_etiqueta',
                label: 'Etiqueta',
                type: 'select',
                isPK: true,
                isFK: true,
                referenceEntity: 'etiqueta',
                referenceKey: 'id_etiqueta',
                optionLabel: 'nombre_etiqueta',
                rules: { ADD: { min_size: 1, max_size: 11 }, EDIT: { min_size: 1, max_size: 11 }, SEARCH: { max_size: 11 } }
            }
            ],
            ['id_programa', 'id_etiqueta'],
            [],
            esTest
        );
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('programa_etiqueta', programa_etiqueta);
else entornoRegistro.programa_etiqueta = programa_etiqueta;
