/**
 * `alumnograduacion` — clase ET3 declarativa para el backend JRIARQ.
 *
 * Origen en `JRIARQ-main/JRIARQ-main/JRIBack`:
 *   app/alumnograduacion/alumnograduacion_CONTROLLER.php
 *   app/alumnograduacion/alumnograduacion_SERVICE.php
 *   app/alumnograduacion/alumnograduacion_MODEL.php
 *
 * Alumnado de graduación: datos de acceso, personales y foto del acto.
 *
 * Solo declara su esquema; formularios, validaciones, tabla y acciones se
 * heredan de `General_Entity_Class` + `EntityHelper`.
 */
class alumnograduacion extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(
            'alumnograduacion',
            [
            {
                name: 'alumnograduacion_login',
                label: 'Login',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 45, format: '^[a-zA-Z0-9._-]+$' }, EDIT: { min_size: 1, max_size: 45, format: '^[a-zA-Z0-9._-]+$' }, SEARCH: { max_size: 45, format: '^[a-zA-Z0-9._-]+$' } }
            },
            {
                name: 'alumnograduacion_password',
                label: 'Contraseña',
                type: 'password',
                rules: { ADD: { min_size: 1, max_size: 45 }, EDIT: { min_size: 1, max_size: 45 }, SEARCH: { max_size: 45 } }
            },
            {
                name: 'alumnograduacion_nombre',
                label: 'Nombre',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 45 }, EDIT: { min_size: 1, max_size: 45 }, SEARCH: { max_size: 45 } }
            },
            {
                name: 'alumnograduacion_apellidos',
                label: 'Apellidos',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 100 }, EDIT: { min_size: 1, max_size: 100 }, SEARCH: { max_size: 100 } }
            },
            {
                name: 'alumnograduacion_titulacion',
                label: 'Titulación',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 100 }, EDIT: { min_size: 1, max_size: 100 }, SEARCH: { max_size: 100 } }
            },
            {
                name: 'alumnograduacion_dni',
                label: 'DNI',
                type: 'text',
                isPK: true,
                rules: { ADD: { min_size: 9, max_size: 9, format: '^[0-9]{8}[A-Za-z]$' }, EDIT: { min_size: 9, max_size: 9, format: '^[0-9]{8}[A-Za-z]$' }, SEARCH: { max_size: 9, format: '^[0-9]{0,8}[A-Za-z]?$' } }
            },
            {
                name: 'alumnograduacion_telefono',
                label: 'Teléfono',
                type: 'text',
                rules: { ADD: { min_size: 9, max_size: 9, format: '^[0-9]{9}$' }, EDIT: { min_size: 9, max_size: 9, format: '^[0-9]{9}$' }, SEARCH: { max_size: 9, format: '^[0-9]*$' } }
            },
            {
                name: 'alumnograduacion_direccion',
                label: 'Dirección',
                type: 'textarea',
                rules: { ADD: { min_size: 1, max_size: 200 }, EDIT: { min_size: 1, max_size: 200 }, SEARCH: { max_size: 200 } }
            },
            {
                name: 'alumnograduacion_email',
                label: 'Email',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 45, format: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$' }, EDIT: { min_size: 1, max_size: 45, format: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$' }, SEARCH: { max_size: 45, format: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$' } }
            },
            {
                name: 'alumnograduacion_fotoacto',
                label: 'Foto del acto',
                type: 'text',
                rules: { SEARCH: { max_size: 150 } }
            },
            {
                name: 'nuevo_alumnograduacion_fotoacto',
                label: 'Nueva foto del acto',
                type: 'file',
                rules: { ADD: { max_size_file: 2000000, type_file: ['image/jpeg', 'image/jpg'], format_name_file: '^[A-Za-z0-9._-]{1,150}\\.(jpg|jpeg)$' }, EDIT: { max_size_file: 2000000, type_file: ['image/jpeg', 'image/jpg'], format_name_file: '^[A-Za-z0-9._-]{1,150}\\.(jpg|jpeg)$' } }
            }
            ],
            ['alumnograduacion_dni', 'alumnograduacion_nombre', 'alumnograduacion_apellidos', 'alumnograduacion_fotoacto'],
            ['alumnograduacion_fotoacto'],
            esTest
        );
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('alumnograduacion', alumnograduacion);
else entornoRegistro.alumnograduacion = alumnograduacion;
