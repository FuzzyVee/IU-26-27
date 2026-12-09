/**
 * `Montse_ubicacion` — clase ET3 declarativa para el backend JRIARQ.
 *
 * Origen en `JRIARQ-main/JRIARQ-main/JRIBack`:
 *   app/Montse_ubicacion/Montse_ubicacion_CONTROLLER.php
 *   app/Montse_ubicacion/Montse_ubicacion_SERVICE.php
 *   app/Montse_ubicacion/Montse_ubicacion_MODEL.php
 *
 * Ubicaciones con coordenadas y cuatro fotografías orientadas.
 *
 * NOTA: El backend usa el mismo nombre para el input de subida y el campo de la BD en $this->files; el frontend usa 'nuevo_' + campo.
 * Solo declara su esquema; formularios, validaciones, tabla y acciones se
 * heredan de `General_Entity_Class` + `EntityHelper`.
 */
class Montse_ubicacion extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(
            'Montse_ubicacion',
            [
            {
                name: 'id_site',
                label: 'ID Ubicación',
                type: 'text',
                isPK: true,
                isAutoincrement: true,
                rules: { ADD: { max_size: 11, format: '^[0-9]+$' }, EDIT: { min_size: 1, max_size: 11, format: '^[0-9]+$' }, SEARCH: { max_size: 11, format: '^[0-9]+$' } }
            },
            {
                name: 'site_latitud',
                label: 'Latitud',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 15, format: '^-?[0-9]+([.,][0-9]+)?$' }, EDIT: { min_size: 1, max_size: 15, format: '^-?[0-9]+([.,][0-9]+)?$' }, SEARCH: { max_size: 15, format: '^-?[0-9]+([.,][0-9]+)?$' } }
            },
            {
                name: 'site_longitud',
                label: 'Longitud',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 15, format: '^-?[0-9]+([.,][0-9]+)?$' }, EDIT: { min_size: 1, max_size: 15, format: '^-?[0-9]+([.,][0-9]+)?$' }, SEARCH: { max_size: 15, format: '^-?[0-9]+([.,][0-9]+)?$' } }
            },
            {
                name: 'site_altitude',
                label: 'Altitud',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 10, format: '^-?[0-9]+([.,][0-9]+)?$' }, EDIT: { min_size: 1, max_size: 10, format: '^-?[0-9]+([.,][0-9]+)?$' }, SEARCH: { max_size: 10, format: '^-?[0-9]+([.,][0-9]+)?$' } }
            },
            {
                name: 'site_locality',
                label: 'Localidad',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 60 }, EDIT: { min_size: 1, max_size: 60 }, SEARCH: { max_size: 60 } }
            },
            {
                name: 'site_north_photo',
                label: 'Foto norte',
                type: 'text',
                rules: { SEARCH: { max_size: 150 } }
            },
            {
                name: 'nuevo_site_north_photo',
                label: 'Nueva foto norte',
                type: 'file',
                rules: { ADD: { max_size_file: 500000, type_file: ['image/jpeg'], format_name_file: '^[A-Za-z0-9._-]{1,150}\\.(jpg)$' }, EDIT: { max_size_file: 500000, type_file: ['image/jpeg'], format_name_file: '^[A-Za-z0-9._-]{1,150}\\.(jpg)$' } }
            },
            {
                name: 'site_south_photo',
                label: 'Foto sur',
                type: 'text',
                rules: { SEARCH: { max_size: 150 } }
            },
            {
                name: 'nuevo_site_south_photo',
                label: 'Nueva foto sur',
                type: 'file',
                rules: { ADD: { max_size_file: 500000, type_file: ['image/jpeg'], format_name_file: '^[A-Za-z0-9._-]{1,150}\\.(jpg)$' }, EDIT: { max_size_file: 500000, type_file: ['image/jpeg'], format_name_file: '^[A-Za-z0-9._-]{1,150}\\.(jpg)$' } }
            },
            {
                name: 'site_east_photo',
                label: 'Foto este',
                type: 'text',
                rules: { SEARCH: { max_size: 150 } }
            },
            {
                name: 'nuevo_site_east_photo',
                label: 'Nueva foto este',
                type: 'file',
                rules: { ADD: { max_size_file: 500000, type_file: ['image/jpeg'], format_name_file: '^[A-Za-z0-9._-]{1,150}\\.(jpg)$' }, EDIT: { max_size_file: 500000, type_file: ['image/jpeg'], format_name_file: '^[A-Za-z0-9._-]{1,150}\\.(jpg)$' } }
            },
            {
                name: 'site_west_photo',
                label: 'Foto oeste',
                type: 'text',
                rules: { SEARCH: { max_size: 150 } }
            },
            {
                name: 'nuevo_site_west_photo',
                label: 'Nueva foto oeste',
                type: 'file',
                rules: { ADD: { max_size_file: 500000, type_file: ['image/jpeg'], format_name_file: '^[A-Za-z0-9._-]{1,150}\\.(jpg)$' }, EDIT: { max_size_file: 500000, type_file: ['image/jpeg'], format_name_file: '^[A-Za-z0-9._-]{1,150}\\.(jpg)$' } }
            }
            ],
            ['id_site', 'site_locality', 'site_north_photo', 'site_south_photo', 'site_east_photo', 'site_west_photo'],
            ['site_north_photo', 'site_south_photo', 'site_east_photo', 'site_west_photo'],
            esTest
        );
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('Montse_ubicacion', Montse_ubicacion);
else entornoRegistro.Montse_ubicacion = Montse_ubicacion;
