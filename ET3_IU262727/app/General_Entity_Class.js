/**
 * General_Entity_Class.js — IDEA DE LA SEMANA 5 preservada.
 *
 * Clase base que contiene TODA la lógica común; una nueva entidad NO necesita
 * reescribir lo que ya extiende. Solo se pasa el esquema:
 *
 *   class miEntidad extends General_Entity_Class {
 *       constructor(esTest = 'no') {
 *           super('miEntidad', [
 *               { name: 'id_mi', label: 'ID', type: 'text', isPK: true,
 *                 rules: { ADD: {...}, EDIT: {...}, SEARCH: {...} } },
 *               // ...más campos; añade `personalized` en las reglas y define
 *               //   prototype.personalize_<campo> / método para validar.
 *           ], ['id_mi'], [], esTest);
 *       }
 *   }
 *
 * Genera validaciones por campo y por acción, handlers de submit, formularios
 * (ADD/EDIT/SEARCH/DELETE/SHOWCURRENT), tabla de datos, etc. vía EntityHelper.
 * Cumple la estructura base de entidad_estructura.js (entity + attributes).
 */
class General_Entity_Class extends AbstractEntidad {
    constructor(nombreentidad, fields = [], columnasamostrar = [], mostrarespecial = [], esTest = 'no') {
        super();

        // Formato oficial de entidad_estructura.js:
        //   super(estructura_area, esTest)
        // Se adapta al esquema interno de `fields` y se mantiene el formato
        // antiguo (nombre, fields, columnas, especiales, esTest) por compatibilidad.
        if (nombreentidad && typeof nombreentidad === 'object') {
            const estructura = nombreentidad;
            if (typeof fields === 'string') esTest = fields;
            const adaptada = General_Entity_Class.fromEstructura(estructura);
            nombreentidad = adaptada.nombreentidad;
            fields = adaptada.fields;
            columnasamostrar = adaptada.columnasamostrar;
            mostrarespecial = adaptada.mostrarespecial;
        }

        this.nombreentidad = nombreentidad;
        this.fields = fields;
        this.columnasamostrar = (columnasamostrar && columnasamostrar.length > 0)
            ? columnasamostrar
            : fields.map(f => f.name);
        this.mostrarespecial = mostrarespecial || [];
        this.atributos = fields.map(f => f.name);
        this.datos = [];

        // Conecta el helper compartido (no hace falta reescribir nada).
        // EntityHelper configura dom, validations, access_functions y genera
        // los métodos de validación y submit dinámicamente.
        this.helper = new EntityHelper(this);

        if (esTest !== 'test') this.SEARCH();
    }

    /**
     * Adapta una definición `estructura_<entidad>` del formato oficial
     * (entidad_estructura.js) al esquema interno basado en `fields`.
     *
     * Cada atributo declara `html`, `db` y `rules.validations`. Este método
     * traduce esos bloques a las propiedades que ya entienden EntityHelper y
     * las clases Dom, y conserva los códigos de error personalizados.
     *
     * @param {Object} estructura Definición oficial de la entidad.
     * @returns {{nombreentidad: string, fields: Array<Object>, columnasamostrar: Array<string>, mostrarespecial: Array<string>}}
     */
    static fromEstructura(estructura) {
        const nombreentidad = estructura.entity || estructura.nombreentidad || 'entidad';
        const attributes = estructura.attributes || {};
        const fields = [];
        const nombresAtributos = Object.keys(attributes);
        const columnasamostrar = Array.isArray(estructura.columnasamostrar)
            ? estructura.columnasamostrar.slice()
            : nombresAtributos.slice();
        const mostrarespecial = Array.isArray(estructura.mostrarespecial)
            ? estructura.mostrarespecial.slice()
            : [];

        nombresAtributos.forEach((nombreAtributo) => {
            const atributo = attributes[nombreAtributo] || {};
            const html = atributo.html || {};
            const db = atributo.db || {};
            const validaciones = (atributo.rules && atributo.rules.validations) || {};

            const tag = String(html.tag || 'input').toLowerCase();
            let type = 'text';
            if (tag === 'select') type = 'select';
            else if (tag === 'textarea') type = 'textarea';
            else if (tag === 'input') type = html.type || 'text';

            const tiposBd = Array.isArray(db.type) ? db.type : (db.type ? [db.type] : []);
            const esFecha = tiposBd.some((tipo) =>
                ['date', 'datetime'].includes(String(tipo).toLowerCase())) ||
                String(html.type || '').toLowerCase() === 'date';
            // El calendario propio trabaja sobre un input de texto.
            if (esFecha && type !== 'file') type = 'text';

            const referenceEntity = db.reference_entity || atributo.reference_entity || null;
            const field = {
                name: nombreAtributo,
                label: html.label || atributo.label || nombreAtributo,
                type: type,
                isPK: db.is_pk === true,
                isAutoincrement: db.is_autoincrement === true,
                isFK: db.is_fk === true || atributo.is_fk === true || Boolean(referenceEntity),
                referenceEntity: referenceEntity,
                referenceKey: db.reference_key || atributo.reference_key || null,
                optionLabel: db.option_label || atributo.option_label || null,
                datePicker: esFecha,
                rows: html.rows,
                cols: html.columns,
                multiple: html.multiple === true,
                visibleSize: html.component_visible_size,
                defaultValue: html.default_value,
                rules: {}
            };

            if (Array.isArray(html.options)) field.options = html.options.slice();

            ['ADD', 'EDIT', 'SEARCH'].forEach((accion) => {
                const reglas = validaciones[accion];
                if (reglas) field.rules[accion] = General_Entity_Class.fromValidations(reglas);
            });

            // db.is_null: false significa "no admite nulo" en esa acción.
            if (db.is_null && typeof db.is_null === 'object') {
                ['ADD', 'EDIT'].forEach((accion) => {
                    const admiteNulo = db.is_null[accion];
                    if (admiteNulo === false && field.type !== 'file' &&
                        !(accion === 'ADD' && field.isAutoincrement)) {
                        const reglas = field.rules[accion] ||
                            (field.rules[accion] = {});
                        if (reglas.min_size === undefined) reglas.min_size = 1;
                    }
                });
            }

            fields.push(field);

            // Un campo de subida nuevo_<campo> implica que el campo almacenado
            // se muestra de forma especial (miniatura del fichero).
            if (type === 'file') {
                const almacenado = nombreAtributo.replace(/^nuevo_/, '');
                if (attributes[almacenado] && !mostrarespecial.includes(almacenado)) {
                    mostrarespecial.push(almacenado);
                } else if (!attributes[almacenado] && !mostrarespecial.includes(nombreAtributo)) {
                    mostrarespecial.push(nombreAtributo);
                }
            }
        });

        return { nombreentidad, fields, columnasamostrar, mostrarespecial };
    }

    /**
     * Traduce las validaciones oficiales de un atributo/acción al formato
     * interno. Las claves atómicas son arrays [parámetro, códigoError].
     * @param {Object} reglas Bloque rules.validations.<ACCION>.
     * @returns {Object} Reglas internas de EntityHelper.
     */
    static fromValidations(reglas) {
        const mapped = {};
        const ruleErrors = {};

        const tomarPar = (clave, destino) => {
            const valor = reglas[clave];
            if (!Array.isArray(valor) || valor.length === 0) return;
            const nombre = destino || clave;
            mapped[nombre] = valor[0];
            if (valor.length > 1 && valor[1]) ruleErrors[nombre] = valor[1];
        };

        tomarPar('min_size');
        tomarPar('max_size');
        tomarPar('exp_reg', 'format');
        tomarPar('exist_file');

        // Las reglas de fichero llevan las propiedades en objetos y el código
        // de error como último elemento: [{max_size_file:...},{type_file:...}, code].
        ['max_size_file', 'type_file', 'format_name_file'].forEach((clave) => {
            const valor = reglas[clave];
            if (!Array.isArray(valor)) return;
            valor.forEach((item) => {
                if (item && typeof item === 'object') {
                    Object.keys(item).forEach((prop) => {
                        if (prop === 'type_file') {
                            mapped.type_file = [].concat(mapped.type_file || [], item[prop]);
                        } else {
                            mapped[prop] = item[prop];
                        }
                    });
                } else if (item) {
                    ruleErrors[clave] = item;
                }
            });
        });

        if (Array.isArray(reglas.personalized)) {
            mapped.personalized = reglas.personalized[0];
            if (reglas.personalized[1]) ruleErrors.personalized = reglas.personalized[1];
        }

        if (Object.keys(ruleErrors).length > 0) mapped.ruleErrors = ruleErrors;
        return mapped;
    }

    /** Genera (sin guardar) un esqueleto de clase para una entidad nueva. */
    generarCodigoNuevaClase(nombreNueva = 'mi_entidad', fieldsEjemplo = null) {
        const fields = fieldsEjemplo || this.fields || [];
        return General_Entity_Class.generarCodigoNuevaClase(this.nombreentidad, nombreNueva, fields);
    }

    static generarCodigoNuevaClase(entidadActual, nombreNueva = 'mi_entidad', fieldsEjemplo = null) {
        const fields = (fieldsEjemplo && fieldsEjemplo.length)
            ? fieldsEjemplo
            : [
                { name: 'id_' + nombreNueva, label: 'ID', type: 'text', isPK: true,
                  rules: { ADD: { min_size: 1, max_size: 11, format: '^[0-9]+$' }, EDIT: { min_size: 1, max_size: 11, format: '^[0-9]+$' } } },
                { name: 'nombre_' + nombreNueva, label: 'Nombre', type: 'text',
                  rules: { ADD: { min_size: 2, max_size: 45 }, EDIT: { min_size: 2, max_size: 45 }, SEARCH: { max_size: 45 } } }
            ];

        const jsonFields = JSON.stringify(fields, null, 4).replace(/^/gm, '    ');

        return `class ${nombreNueva} extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar 'test' para saltar el SEARCH inicial.
     */
    constructor(esTest = 'no') {
        super(
            '${nombreNueva}',          // nombreentidad
            ${jsonFields},             // fields (html/db/rules; flag 'personalized' activa validación propia)
            ['id_${nombreNueva}'],     // columnasamostrar
            [],                         // mostrarespecial
            esTest                      // 'test' para saltar SEARCH inicial
        );

        // Relaciones (clave foránea) vía la clase Relacion:
        // Relaciones.registrar({
        //     origen: '${nombreNueva}', origenCampo: 'id_otro',
        //     destino: 'otro', destinoClave: 'id_otro', etiqueta: 'nombre_otro', tipo: 'muchos_a_uno'
        // });
    }
}

/* Ejemplo de validación personalizada (activada por la flag \`personalized\`):
${nombreNueva}.prototype.personalize_<campo> = function () {
    const input = document.getElementById('<campo>');
    if (!input || !input.value) return true;
    return <condición> ? true : '<campo>_personalized_ko';
};
*/

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('${nombreNueva}', ${nombreNueva});
else entornoRegistro.${nombreNueva} = ${nombreNueva};
`;
    }
}

if (typeof window !== 'undefined') window.General_Entity_Class = General_Entity_Class;
else if (typeof globalThis !== 'undefined') globalThis.General_Entity_Class = General_Entity_Class;
if (typeof module !== 'undefined' && module.exports) module.exports = General_Entity_Class;
