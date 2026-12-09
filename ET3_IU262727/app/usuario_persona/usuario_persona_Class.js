/**
 * usuario_persona — EJEMPLO de entidad relación con MUCHAS validaciones personalizadas.
 *
 * Caso "usuario-persona": combina datos de acceso (usuario/dni) con datos personales
 * (persona) y rol. Demuestra:
 *  - validación personalizada activada por la FLAG `personalized` de la estructura
 *    (no se detecta por nombre), con métodos `personalize_*` en la clase.
 *  - `personalized: true` (método por defecto `personalize_<campo>`).
 *  - `personalized: 'nombreMetodo'` (método explícito).
 *  - definición de relaciones mediante Relaciones (clase Relacion).
 *
 * Cumple la estructura base de entidad_estructura.js.
 */
class usuario_persona extends General_Entity_Class {
    constructor(esTest = 'no') {
        const reUsuario = '^[a-zA-Z0-9._-]+$';
        const reNombre = '^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s\\.\\-]+$';
        const reFecha = '^(?:0[1-9]|[12]\\d|3[01])/(?:0[1-9]|1[0-2])/(?:19|20)\\d{2}$';
        const reDni = '^[0-9]{8}[A-Za-z]$';
        const reEmail = '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$';

        const nombreentidad = 'usuario_persona';
        const fields = [
            {
                name: 'dni', label: 'DNI', type: 'text', isPK: true,
                rules: {
                    ADD: { min_size: 9, max_size: 9, format: reDni, personalized: 'personalize_dni' },
                    EDIT: { min_size: 9, max_size: 9, format: reDni, personalized: 'personalize_dni' },
                    SEARCH: { max_size: 9, format: '^[0-9]{0,8}[A-Za-z]?$' }
                }
            },
            {
                name: 'usuario', label: 'Usuario', type: 'text',
                rules: {
                    ADD: { min_size: 3, max_size: 45, format: reUsuario, personalized: true },
                    EDIT: { min_size: 3, max_size: 45, format: reUsuario, personalized: true }
                }
            },
            {
                name: 'contrasena', label: 'Contraseña', type: 'password',
                rules: {
                    ADD: { min_size: 8, max_size: 45, personalized: 'personalize_contrasena' },
                    EDIT: { min_size: 8, max_size: 45, personalized: 'personalize_contrasena' }
                }
            },
            {
                name: 'nombre_persona', label: 'Nombre', type: 'text',
                rules: {
                    ADD: { min_size: 2, max_size: 45, format: reNombre, personalized: true },
                    EDIT: { min_size: 2, max_size: 45, format: reNombre, personalized: true }
                }
            },
            {
                name: 'apellidos_persona', label: 'Apellidos', type: 'text',
                rules: {
                    ADD: { min_size: 3, max_size: 100, format: reNombre, personalized: true },
                    EDIT: { min_size: 3, max_size: 100, format: reNombre, personalized: true }
                }
            },
            {
                name: 'fechaNacimiento_persona', label: 'Fecha Nacimiento', type: 'text',
                rules: {
                    ADD: { max_size: 10, format: reFecha, personalized: 'personalize_fechaNacimiento_persona' },
                    EDIT: { max_size: 10, format: reFecha, personalized: 'personalize_fechaNacimiento_persona' }
                }
            },
            {
                name: 'email_persona', label: 'Email', type: 'text',
                rules: {
                    ADD: { min_size: 3, max_size: 45, format: reEmail, personalized: 'personalize_email_persona' },
                    EDIT: { min_size: 3, max_size: 45, format: reEmail, personalized: 'personalize_email_persona' }
                }
            },
            {
                name: 'telefono_persona', label: 'Teléfono', type: 'text',
                rules: {
                    ADD: { min_size: 9, max_size: 9, format: '^[0-9]{9}$', personalized: 'personalize_telefono_persona' },
                    EDIT: { min_size: 9, max_size: 9, format: '^[0-9]{9}$', personalized: 'personalize_telefono_persona' }
                }
            },
            {
                name: 'id_rol', label: 'Rol', type: 'select', isFK: true,
                referenceEntity: 'rol', referenceKey: 'id_rol', optionLabel: 'rol_name', options: [],
                rules: { ADD: { min_size: 1, max_size: 11, format: '^[0-9]+$' }, EDIT: { min_size: 1, max_size: 11, format: '^[0-9]+$' } }
            }
        ];

        // Semana 5: super(nombre, fields, columnasamostrar, mostrarespecial, esTest) conecta todo.
        super(nombreentidad, fields,
            ['dni', 'usuario', 'nombre_persona', 'apellidos_persona', 'fechaNacimiento_persona', 'id_rol'],
            [], esTest);
        this.setupRelaciones();
    }

    setupRelaciones() {
        // Definir la relación FK mediante la clase Relacion.
        if (typeof Relaciones !== 'undefined') {
            Relaciones.registrar({
                origen: 'usuario_persona', origenCampo: 'id_rol',
                destino: 'rol', destinoClave: 'id_rol', etiqueta: 'rol_name', tipo: 'muchos_a_uno'
            });
            Relaciones.registrar({
                origen: 'usuario', origenCampo: 'id_rol',
                destino: 'rol', destinoClave: 'id_rol', etiqueta: 'rol_name', tipo: 'muchos_a_uno'
            });
        }
    }
}

/* ---------- Validaciones personalizadas (activadas por flag `personalized`) ---------- */

/** `personalized: true` -> método por defecto personalize_<campo> */
usuario_persona.prototype.personalize_usuario = function () {
    const el = document.getElementById('usuario');
    if (!el || !el.value) return true;
    return /^(?=.*[a-zA-Z])(?=.*[0-9]).{3,45}$/.test(el.value) ? true : 'usuario_personalized_ko';
};

usuario_persona.prototype.personalize_nombre_persona = function () {
    const el = document.getElementById('nombre_persona');
    if (!el || !el.value) return true;
    return /^[a-zA-ZñÑáéíóúÁÉÍÓÚ\s\.\-]+$/.test(el.value) ? true : 'nombre_persona_personalized_ko';
};

usuario_persona.prototype.personalize_apellidos_persona = function () {
    const el = document.getElementById('apellidos_persona');
    if (!el || !el.value) return true;
    const partes = el.value.trim().split(/\s+/);
    return partes.length >= 2 ? true : 'apellidos_persona_personalized_ko'; // al menos dos apellidos
};

/** `personalized: 'nombreMetodo'` -> método explícito */
usuario_persona.prototype.personalize_dni = function () {
    const el = document.getElementById('dni');
    if (!el || !el.value) return true;
    const valor = el.value.trim().toUpperCase();
    if (!/^[0-9]{8}[A-Z]$/.test(valor)) return 'dni_format_ko';
    const letras = 'TRWAGMYFPDXBNJZSQVHLCKE';
    const letra = letras.charAt(parseInt(valor.substring(0, 8), 10) % 23);
    return valor.charAt(8) === letra ? true : 'dni_personalized_ko';
};

usuario_persona.prototype.personalize_contrasena = function () {
    const el = document.getElementById('contrasena');
    if (!el || !el.value) return true;
    const v = el.value;
    return /(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,}/.test(v) ? true : 'contrasena_personalized_ko';
};

usuario_persona.prototype.personalize_fechaNacimiento_persona = function () {
    const el = document.getElementById('fechaNacimiento_persona');
    if (!el || !el.value) return true;
    const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(el.value);
    if (!m) return 'fechaNacimiento_persona_personalized_ko';
    const dia = +m[1], mes = +m[2], anio = +m[3];
    const f = new Date(anio, mes - 1, dia);
    const fechaReal = f.getFullYear() === anio && f.getMonth() === mes - 1 && f.getDate() === dia;
    if (!fechaReal) return 'fechaNacimiento_persona_personalized_ko';
    const edad = (new Date().getFullYear()) - anio;
    return edad >= 0 && edad < 120 ? true : 'fechaNacimiento_persona_personalized_ko';
};

usuario_persona.prototype.personalize_email_persona = function () {
    const el = document.getElementById('email_persona');
    if (!el || !el.value) return true;
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(el.value) ? true : 'email_persona_personalized_ko';
};

usuario_persona.prototype.personalize_telefono_persona = function () {
    const el = document.getElementById('telefono_persona');
    if (!el || !el.value) return true;
    return /^[6-9][0-9]{8}$/.test(el.value) ? true : 'telefono_persona_personalized_ko';
};

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('usuario_persona', usuario_persona);
else entornoRegistro.usuario_persona = usuario_persona;
