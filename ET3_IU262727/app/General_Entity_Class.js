/**
 * General_Entity_Class.js — motor común de entidades.
 *
 * Es la base de todas las entidades de la interfaz. Cada clase concreta solo
 * declara su estructura (formato de entidad_estructura.js) y aquí se conecta
 * todo lo demás: validaciones por campo y acción, envío de formularios,
 * formularios ADD/EDIT/SEARCH/DELETE/SHOWCURRENT, tabla de datos, relaciones…
 *
 * La forma recomendada de definir una entidad es:
 *  
 *   Inisde Its own folder : estructura_miEntidad.js
 *   const estructura_miEntidad = { entity: 'miEntidad', attributes: { ... } }; 
 *
 *   Inisde Its own folder : miEntidad_Class.js
 *   class miEntidad extends General_Entity_Class {
 *       constructor(esTest = 'no') {
 *           super(estructura_miEntidad, esTest);
 *       }
 *   }
 *
 * También se acepta un formato antiguo (nombre, fields, columnas, especiales,
 * esTest) Porque no me da el tiempo para quitar la logica
 *
 */
class General_Entity_Class extends AbstractEntidad {
    constructor(nombreentidad, fields = [], columnasamostrar = [], mostrarespecial = [], esTest = 'no') {
        super();

        // Hay dos formas de construir una entidad:
        //  - super(estructura_area, esTest): el formato oficial de entidad_estructura.js.
        //  - super('area', fields, columnas, especiales, esTest): el formato antiguo.
        // Si llega la estructura actual, la traducimos a `fields`, que es lo que
        // entienden EntityHelper y las clases Dom.
        if (nombreentidad && typeof nombreentidad === 'object') {
            const estructura = nombreentidad;
            // Aviso si la estructura esta mal nombrada: su entity deberia
            // coincidir con la clase que la pasa a super(). :v
            const nombreClase = this.constructor && this.constructor.name;
            if (nombreClase && nombreClase !== 'General_Entity_Class' &&
                estructura.entity && estructura.entity !== nombreClase) {
                console.error(`[estructura] ${nombreClase}: la estructura pasada a super() tiene ` +
                    `entity "${estructura.entity}" y deberia ser "${nombreClase}" ` +
                    `(const estructura_${nombreClase}).`);
            }
            if (typeof fields === 'string') esTest = fields;
            const adaptada = General_Entity_Class.fromEstructura(estructura);
            nombreentidad = adaptada.nombreentidad;
            fields = adaptada.fields;
            columnasamostrar = adaptada.columnasamostrar;
            mostrarespecial = adaptada.mostrarespecial;
            // La definición oficial se conserva accesible en la entidad.
            this.mostrarespecialDeclarado = adaptada.mostrarespecialDeclarado === true;
            this.estructura = estructura;
            this.attributes = estructura.attributes || {};
        }

        this.nombreentidad = nombreentidad;
        this.entity = nombreentidad;
        // Todas las entidades exponen la vista `attributes` del formato oficial,
        // aunque internamente el motor trabaje con el array `fields`.
        if (!this.attributes) {
            this.attributes = General_Entity_Class.toAttributes(fields);
        }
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
        // mostrarespecial es OPCIONAL en la estructura: si no se declara, se
        // deriva mas abajo (campos foto/file y contrapartidas nuevo_<campo>).
        const mostrarespecialDeclarado =
            Object.prototype.hasOwnProperty.call(estructura, 'mostrarespecial');
        const mostrarespecial = Array.isArray(estructura.mostrarespecial)
            ? estructura.mostrarespecial.slice()
            : [];

        // Cada atributo del formato oficial tiene tres bloques:
        //   html -> cómo se dibuja el control
        //   db   -> qué representa en la base de datos
        //   rules.validations -> qué se comprueba en cada acción
        nombresAtributos.forEach((nombreAtributo) => {
            const atributo = attributes[nombreAtributo] || {};
            const html = atributo.html || {};
            const db = atributo.db || {};
            const validaciones = (atributo.rules && atributo.rules.validations) || {};

            // El tag HTML decide el tipo de control; los input conservan su type.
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

            // Las extensiones is_fk/reference_entity permiten declarar relaciones
            // desde la estructura; si faltan, EntityHelper las deduce del nombre.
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

            // Avisos de estructura incompleta: faltan elementos html/db/rules
            // que la plantilla de entidad_estructura.js declara obligatorios.
            // Se avisa en consola pero se sigue con los valores por defecto.
            const avisoEstructura = (mensaje) => console.error(
                `[estructura] ${nombreentidad}.${nombreAtributo}: ${mensaje}`);
            if (!atributo.html) {
                avisoEstructura('falta el bloque html (tag, type/options segun el control).');
            } else {
                if (!html.tag) avisoEstructura('falta html.tag; se asume "input".');
                if (tag === 'input' && !html.type) avisoEstructura('falta html.type en un input; se asume "text".');
                if (tag === 'select' && !field.isFK && !Array.isArray(html.options)) {
                    avisoEstructura('falta html.options en un select que no es clave foranea.');
                }
                if (tag === 'textarea' && (html.rows === undefined || html.columns === undefined)) {
                    avisoEstructura('faltan html.rows/html.columns en un textarea.');
                }
            }
            if (!atributo.db || !Array.isArray(db.type)) {
                avisoEstructura('falta db.type (p. ej. ["string"], ["int"], ["date"]).');
            }
            if (!atributo.rules || !validaciones || Object.keys(validaciones).length === 0) {
                avisoEstructura('falta rules.validations (al menos una accion ADD/EDIT/SEARCH).');
            }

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

        if (!mostrarespecialDeclarado) {
            // Sin declaración: son especiales los campos de foto/fichero
            // (por nombre o por tener su nuevo_<campo> de tipo file, ya
            // añadido en el bucle anterior).
            nombresAtributos.forEach((nombreAtributo) => {
                if (!/^nuevo_/.test(nombreAtributo) && /foto|file/i.test(nombreAtributo) &&
                    !mostrarespecial.includes(nombreAtributo)) {
                    mostrarespecial.push(nombreAtributo);
                }
            });
        }

        return { nombreentidad, fields, columnasamostrar, mostrarespecial, mostrarespecialDeclarado };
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

        // En el formato oficial cada regla es [valor, códigoDeError?]. Aquí
        // separamos el valor (para validar) del código (para mostrar el mensaje).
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

    /**
     * Vista inversa: construye un objeto `attributes` del formato oficial a
     * partir del esquema interno `fields`. Permite que cualquier entidad
     * (también las del formato antiguo) exponga `entidad.attributes`.
     * @param {Array<Object>} fields Campos internos de la entidad.
     * @returns {Object} Atributos con la forma html/db/rules de entidad_estructura.js.
     */
    static toAttributes(fields) {
        const attributes = {};

        (fields || []).forEach((field) => {
            const esEntrada = field.type !== 'select' && field.type !== 'textarea';
            const html = {
                tag: field.type === 'select'
                    ? 'select'
                    : (field.type === 'textarea' ? 'textarea' : 'input')
            };
            if (field.label) html.label = field.label;
            if (esEntrada) html.type = field.datePicker ? 'date' : (field.type || 'text');
            // Las opciones de una FK se cargan del backend en tiempo de ejecución;
            // solo se serializan las de un enumerado estático.
            if (Array.isArray(field.options) && !field.isFK) html.options = field.options.slice();
            if (field.rows) html.rows = field.rows;
            if (field.cols) html.columns = field.cols;
            if (field.multiple) html.multiple = true;
            if (field.visibleSize) html.component_visible_size = field.visibleSize;
            if (field.defaultValue !== undefined) html.default_value = field.defaultValue;

            const db = {};
            if (field.isPK) db.is_pk = true;
            if (field.isAutoincrement) db.is_autoincrement = true;
            if (field.isFK) db.is_fk = true;
            if (field.referenceEntity) db.reference_entity = field.referenceEntity;
            if (field.referenceKey) db.reference_key = field.referenceKey;
            if (field.optionLabel) db.option_label = field.optionLabel;
            db.type = [field.datePicker ? 'date' : (
                field.isPK || field.isAutoincrement || /^id_/i.test(field.name) ? 'int' : 'string'
            )];
            db.is_null = {};
            ['ADD', 'EDIT', 'SEARCH'].forEach((accion) => {
                const reglas = field.rules && field.rules[accion];
                db.is_null[accion] = !(reglas && typeof reglas.min_size === 'number' &&
                    reglas.min_size >= 1);
            });

            attributes[field.name] = {
                html: html,
                db: db,
                rules: { validations: General_Entity_Class.toValidations(field) }
            };
        });

        return attributes;
    }

    /**
     * Empaqueta una entidad completa en el formato oficial `estructura_<entidad>`.
     * @param {Object} entidad Instancia con nombreentidad, fields, columnas y especiales.
     * @returns {Object} Estructura lista para `super(estructura, esTest)`.
     */
    static toEstructura(entidad) {
        return {
            entity: entidad.nombreentidad,
            attributes: General_Entity_Class.toAttributes(entidad.fields),
            columnasamostrar: (entidad.columnasamostrar || []).slice(),
            mostrarespecial: (entidad.mostrarespecial || []).slice()
        };
    }

    /**
     * Traduce las reglas internas de un campo al bloque oficial
     * `rules.validations.<ACCION>` (cada regla es [parámetro, códigoError]).
     * @param {Object} field Campo interno.
     * @returns {Object} Validaciones por acción.
     */
    static toValidations(field) {
        const validations = {};
        const errores = (field.rules && field.rules.ruleErrors) || {};
        const par = (valor, clave) =>
            errores[clave] ? [valor, errores[clave]] : [valor];

        ['ADD', 'EDIT', 'SEARCH'].forEach((accion) => {
            const reglas = field.rules && field.rules[accion];
            if (!reglas) return;
            const salida = {};
            if (reglas.min_size !== undefined) salida.min_size = par(reglas.min_size, 'min_size');
            if (reglas.max_size !== undefined) salida.max_size = par(reglas.max_size, 'max_size');
            if (reglas.format !== undefined) salida.exp_reg = par(reglas.format, 'format');
            if (reglas.exist_file !== undefined) salida.exist_file = par(reglas.exist_file, 'exist_file');
            if (reglas.max_size_file !== undefined) {
                salida.max_size_file = par({ max_size_file: reglas.max_size_file }, 'max_size_file');
            }
            if (reglas.type_file !== undefined) {
                salida.type_file = par({ type_file: reglas.type_file }, 'type_file');
            }
            if (reglas.format_name_file !== undefined) {
                salida.format_name_file = par({ format_name_file: reglas.format_name_file }, 'format_name_file');
            }
            if (reglas.personalized !== undefined) {
                salida.personalized = par(reglas.personalized, 'personalized');
            }
            if (Object.keys(salida).length > 0) validations[accion] = salida;
        });

        return validations;
    }

    /**
     * Serializa una estructura oficial en un formato compacto y legible:
     * claves sin comillas cuando son identificadores, arrays simples en línea
     * y objetos pequeños en una sola línea cuando caben.
     * No cambia los datos, solo su representación.
     * @param {*} valor Valor a serializar (objeto, array o primitivo).
     * @param {number} [nivel=0] Nivel de sangría.
     * @returns {string} Representación compacta.
     */
    static formatearEstructura(valor, nivel = 0) {
        const sangria = '    '.repeat(nivel);
        const sangriaHija = '    '.repeat(nivel + 1);

        if (valor === null || typeof valor !== 'object') {
            return valor === undefined ? 'undefined' : JSON.stringify(valor);
        }

        const inline = General_Entity_Class.formatearEstructuraInline(valor);
        // En el nivel 0 se deja expandido; dentro, se acepta lo que quepa en 96 caracteres.
        if (nivel > 0 && inline !== null && inline.length <= 96) return inline;

        if (Array.isArray(valor)) {
            if (valor.length === 0) return '[]';
            return '[\n' + valor
                .map((item) => sangriaHija + General_Entity_Class.formatearEstructura(item, nivel + 1))
                .join(',\n') + '\n' + sangria + ']';
        }

        const claves = Object.keys(valor);
        if (claves.length === 0) return '{}';
        return '{\n' + claves.map((clave) => {
            const nombre = /^[A-Za-z_$][\w$]*$/.test(clave) ? clave : JSON.stringify(clave);
            return sangriaHija + nombre + ': ' +
                General_Entity_Class.formatearEstructura(valor[clave], nivel + 1);
        }).join(',\n') + '\n' + sangria + '}';
    }

    /**
     * Intenta representar un valor en una sola línea.
     * @param {*} valor Valor a representar.
     * @returns {string|null} Representación en línea, o null si no es posible.
     * @private
     */
    static formatearEstructuraInline(valor) {
        if (valor === null || typeof valor !== 'object') {
            return valor === undefined ? 'undefined' : JSON.stringify(valor);
        }
        if (Array.isArray(valor)) {
            const partes = valor.map((item) => General_Entity_Class.formatearEstructuraInline(item));
            if (partes.some((parte) => parte === null)) return null;
            return '[' + partes.join(', ') + ']';
        }

        const claves = Object.keys(valor);
        if (claves.length === 0) return '{}';
        const partes = [];
        for (const clave of claves) {
            const hijo = General_Entity_Class.formatearEstructuraInline(valor[clave]);
            if (hijo === null) return null;
            const nombre = /^[A-Za-z_$][\w$]*$/.test(clave) ? clave : JSON.stringify(clave);
            partes.push(nombre + ': ' + hijo);
        }
        return '{ ' + partes.join(', ') + ' }';
    }

    /**
     * Genera los ficheros de una entidad nueva respetando la separación oficial:
     * estructura en `estructura_<nombre>.js` y clase en `<nombre>_Class.js`.
     * @param {string} entidadActual Entidad de partida (solo informativa).
     * @param {string} [nombreNueva='mi_entidad'] Nombre de la entidad nueva.
     * @param {Array<Object>|null} [fieldsEjemplo=null] Campos de ejemplo.
     * @returns {Array<{nombre: string, codigo: string}>} Ficheros generados.
     */
    static generarFicherosNuevaClase(entidadActual, nombreNueva = 'mi_entidad', fieldsEjemplo = null) {
        const fields = (fieldsEjemplo && fieldsEjemplo.length)
            ? fieldsEjemplo
            : [
                { name: 'id_' + nombreNueva, label: 'ID', type: 'text', isPK: true,
                  rules: { ADD: { min_size: 1, max_size: 11, format: '^[0-9]+$' }, EDIT: { min_size: 1, max_size: 11, format: '^[0-9]+$' } } },
                { name: 'nombre_' + nombreNueva, label: 'Nombre', type: 'text',
                  rules: { ADD: { min_size: 2, max_size: 45 }, EDIT: { min_size: 2, max_size: 45 }, SEARCH: { max_size: 45 } } }
            ];

        const estructura = {
            entity: nombreNueva,
            attributes: General_Entity_Class.toAttributes(fields),
            columnasamostrar: fields.map((field) => field.name),
            mostrarespecial: fields
                .filter((field) => field.type === 'file')
                .map((field) => field.name.replace(/^nuevo_/, ''))
                .filter((almacenado) => fields.some((field) => field.name === almacenado))
        };
        const nombreEstructura = `estructura_${nombreNueva}`;
        const primerCampo = fields.length ? fields[0].name : '<campo>';
        const textoAtributos = General_Entity_Class.formatearEstructura(estructura.attributes);
        // Ejemplo de personalized comentado dentro de la estructura: va justo
        // tras abrir attributes, listo para copiar a cualquier atributo.
        const textoAtributosConEjemplo = textoAtributos.includes('\n')
            ? textoAtributos.replace('\n',
                '\n    // Ejemplo de validacion personalizada : copia la linea personalized en el\n' +
                '    // rules.validations de cualquier atributo, por ejemplo. ' + primerCampo + ', y define\n' +
                '    // el metodo dentro de la clase ' + nombreNueva + '\n' +
                '    // ADD: { personalized: ["personalized_' + primerCampo + '"] },\n')
            : textoAtributos;

        const codigoEstructura = `/**
 * ${nombreNueva} — definicion de la estructura de la entidad.
 *
 * Que es cada cosa:
 *  - entity: nombre de la entidad (OBLIGATORIO). Debe coincidir con la carpeta
 *    app/${nombreNueva}/, con la clase ${nombreNueva} y con este fichero
 *    estructura_${nombreNueva}.js (si no coincide, se avisa al generarla).
 *  - attributes: un bloque por cada campo de la entidad. Cada campo tiene:
 *      html: como se dibuja en el formulario.
 *        - tag (obligatorio): tipo de control, p. ej. "input", "select", "textarea".
 *        - type: obligatorio si tag es "input" (text, date, file, password...).
 *        - options: obligatorias si tag es "select" y NO es clave foranea
 *          (si es FK, las opciones se cargan de la entidad referenciada).
 *        - rows / columns: obligatorias si tag es "textarea".
 *        - label: texto visible de la etiqueta del campo.
 *      db: como se guarda en la base de datos.
 *        - type (obligatorio): tipo basico, p. ej. ["int"], ["string"], ["date"].
 *        - is_pk / is_autoincremental: clave primaria / id autoincremental.
 *        - is_fk con reference_entity / reference_key / option_label: clave
 *          foranea hacia otra entidad (con eso se cargan sus opciones).
 *        - is_null por accion (ADD/EDIT/SEARCH): false = obligatorio.
 *      rules.validations: validaciones por accion (ADD, EDIT, SEARCH). Cada
 *        regla es [valor, codigoError?]: min_size, max_size, exp_reg
 *        (formato), exist_file / max_size_file / type_file /
 *        format_name_file (ficheros) y personalized (metodo de la clase,
 *        ver el ejemplo comentado dentro de attributes).
 *  - columnasamostrar / mostrarespecial: OPCIONALES, comentadas al final.
 */
const ${nombreEstructura} = {
    // Nombre de la entidad (obligatorio): carpeta, clase y este fichero.
    entity: ${JSON.stringify(nombreNueva)},

    // Atributos de la entidad: un bloque html/db/rules por campo.
    attributes: ${textoAtributosConEjemplo},

    // columnasamostrar: OPCIONAL. Columnas que se muestran en la tabla de
    // resultados. Si se omite esta linea, se muestran todos los atributos.
    columnasamostrar: ${JSON.stringify(estructura.columnasamostrar)},

    // mostrarespecial: OPCIONAL. Campos con representacion especial en la
    // tabla: la miniatura de la foto/fichero subido con su campo
    // nuevo_<campo> de tipo file. Si no hay ninguno, dejala vacia: [].
    mostrarespecial: ${JSON.stringify(estructura.mostrarespecial)}
};
`;

        const codigoClase = `/**
 * Entidad \`${nombreNueva}\` — clase de la entidad. (Definicion Opcional)
 *
 * Que es este fichero: la clase concreta de la entidad. En la estructura
 * (estructura_${nombreNueva}.js) van los datos y las reglas; aqui solo se
 * le pasa esa estructura a la clase general y, si hacen falta, los metodos
 * de validacion personalizada personalized_<campo>() / specialized_<campo>().
 * @class
 * @extends General_Entity_Class
 */
class ${nombreNueva} extends General_Entity_Class {
    /**
     * Crea la entidad con su estructura. super(...) conecta la estructura con
     * el motor comun (formularios, tabla, validaciones y backend) y, salvo
     * que se pase 'test', hace el SEARCH inicial al construirla.
     * @param {string} [esTest='no'] Pasar 'test' para saltar el SEARCH inicial
     *   (solo tiene sentido al ejecutarla desde los tests).
     */
    constructor(esTest = 'no') {
        super(${nombreEstructura}, esTest);

        // Las relaciones FK se resuelven automáticamente a partir de
        // db.is_fk / db.reference_entity de la estructura.
    }

    // Ejemplo de validación personalizada para el campo "${primerCampo}":
    // descomenta el método, adapta la condición y activalo en la estructura
    // descomentando la línea "personalized" de ejemplo de ese campo (o con
    // personalized: [true, '${primerCampo}_personalized_ko']).
    // Va DENTRO de la clase, sin asignaciones fuera; llamarlo
    // specialized_${primerCampo}() también vale.
    // personalized_${primerCampo}() {
    //     const input = document.getElementById('${primerCampo}');
    //     if (!input || !input.value) return true;
    //     return <condicion> ? true : '${primerCampo}_personalized_ko';
    // }
}

`;

        return [
            { nombre: `estructura_${nombreNueva}.js`, codigo: codigoEstructura },
            { nombre: `${nombreNueva}_Class.js`, codigo: codigoClase }
        ];
    }

    /**
     * Devuelve el código de los dos ficheros en un único texto con marcadores
     * `// @file`, que es lo que se muestra en el editor.
     * @param {string} entidadActual Entidad de partida.
     * @param {string} [nombreNueva='mi_entidad'] Nombre de la entidad nueva.
     * @param {Array<Object>|null} [fieldsEjemplo=null] Campos de ejemplo.
     * @returns {string} Código combinado del editor.
     */
    static generarCodigoNuevaClase(entidadActual, nombreNueva = 'mi_entidad', fieldsEjemplo = null) {
        return General_Entity_Class
            .generarFicherosNuevaClase(entidadActual, nombreNueva, fieldsEjemplo)
            .map((fichero) => `// @file ${fichero.nombre}\n${fichero.codigo.trimEnd()}\n`)
            .join('\n');
    }
}

if (typeof window !== 'undefined') window.General_Entity_Class = General_Entity_Class;
else if (typeof globalThis !== 'undefined') globalThis.General_Entity_Class = General_Entity_Class;
if (typeof module !== 'undefined' && module.exports) module.exports = General_Entity_Class;
