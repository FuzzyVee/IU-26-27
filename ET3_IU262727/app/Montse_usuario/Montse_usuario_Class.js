/**
 * `Montse_usuario` — clase ET3 declarativa para el backend JRIARQ.
 *
 * Origen en `JRIARQ-main/JRIARQ-main/JRIBack`:
 *   app/Montse_usuario/Montse_usuario_CONTROLLER.php
 *   app/Montse_usuario/Montse_usuario_SERVICE.php
 *   app/Montse_usuario/Montse_usuario_MODEL.php
 *
 * Usuarios del módulo Montse con datos personales y de acceso.
 *
 * Solo declara su esquema; formularios, validaciones, tabla y acciones se
 * heredan de `General_Entity_Class` + `EntityHelper`.
 */
class Montse_usuario extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(
            'Montse_usuario',
            [
            {
                name: 'usuario_login',
                label: 'Login',
                type: 'text',
                isPK: true,
                rules: { ADD: { min_size: 1, max_size: 45, format: '^[a-zA-Z0-9._-]+$' }, EDIT: { min_size: 1, max_size: 45, format: '^[a-zA-Z0-9._-]+$' }, SEARCH: { max_size: 45, format: '^[a-zA-Z0-9._-]+$' } }
            },
            {
                name: 'usuario_password',
                label: 'Contraseña',
                type: 'password',
                rules: { ADD: { min_size: 1, max_size: 45 }, EDIT: { min_size: 1, max_size: 45 }, SEARCH: { max_size: 45 } }
            },
            {
                name: 'usuario_dni',
                label: 'DNI',
                type: 'text',
                rules: { ADD: { min_size: 9, max_size: 9, format: '^[0-9]{8}[A-Za-z]$' }, EDIT: { min_size: 9, max_size: 9, format: '^[0-9]{8}[A-Za-z]$' }, SEARCH: { max_size: 9, format: '^[0-9]{0,8}[A-Za-z]?$' } }
            },
            {
                name: 'usuario_nombre',
                label: 'Nombre',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 45 }, EDIT: { min_size: 1, max_size: 45 }, SEARCH: { max_size: 45 } }
            },
            {
                name: 'usuario_apellidos',
                label: 'Apellidos',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 100 }, EDIT: { min_size: 1, max_size: 100 }, SEARCH: { max_size: 100 } }
            },
            {
                name: 'usuario_telefono',
                label: 'Teléfono',
                type: 'text',
                rules: { ADD: { min_size: 9, max_size: 9, format: '^[0-9]{9}$' }, EDIT: { min_size: 9, max_size: 9, format: '^[0-9]{9}$' }, SEARCH: { max_size: 9, format: '^[0-9]*$' } }
            },
            {
                name: 'usuario_email',
                label: 'Email',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 45, format: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$' }, EDIT: { min_size: 1, max_size: 45, format: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$' }, SEARCH: { max_size: 45, format: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$' } }
            },
            {
                name: 'usuario_direccion',
                label: 'Dirección',
                type: 'textarea',
                rules: { ADD: { min_size: 1, max_size: 200 }, EDIT: { min_size: 1, max_size: 200 }, SEARCH: { max_size: 200 } }
            },
            {
                name: 'usuario_fechaNacimiento',
                label: 'Fecha de nacimiento',
                type: 'text',
                datePicker: true,
                rules: { ADD: { min_size: 1, max_size: 10, format: '^[0-9]{2}/[0-9]{2}/[0-9]{4}$' }, EDIT: { min_size: 1, max_size: 10, format: '^[0-9]{2}/[0-9]{2}/[0-9]{4}$' }, SEARCH: { max_size: 10, format: '^[0-9]{2}/[0-9]{2}/[0-9]{4}$' } }
            },
            {
                name: 'usuario_pais',
                label: 'País',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 45 }, EDIT: { min_size: 1, max_size: 45 }, SEARCH: { max_size: 45 } }
            },
            {
                name: 'usuario_genero',
                label: 'Género',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 20 }, EDIT: { min_size: 1, max_size: 20 }, SEARCH: { max_size: 20 } }
            },
            {
                name: 'usuario_estudios',
                label: 'Estudios',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 60 }, EDIT: { min_size: 1, max_size: 60 }, SEARCH: { max_size: 60 } }
            },
            {
                name: 'usuario_rol',
                label: 'Rol',
                type: 'text',
                rules: { ADD: { min_size: 1, max_size: 20 }, EDIT: { min_size: 1, max_size: 20 }, SEARCH: { max_size: 20 } }
            }
            ],
            ['usuario_login', 'usuario_nombre', 'usuario_apellidos', 'usuario_rol'],
            [],
            esTest
        );
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('Montse_usuario', Montse_usuario);
else entornoRegistro.Montse_usuario = Montse_usuario;
