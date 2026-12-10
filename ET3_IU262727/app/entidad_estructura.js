/**
 * Plantilla oficial de definición de una entidad.
 *
 * Una entidad de la interfaz se reparte en dos ficheros dentro de `app/<entidad>/`:
 *
 *   - `estructura_<entidad>.js`: declara los datos de la entidad con la forma
 *     descrita en `EstructuraEntidad` (entity + attributes, y opcionalmente
 *     columnasamostrar / mostrarespecial).
 *   - `<entidad>_Class.js`: declara la clase que extiende la clase general de
 *     entidad y le pasa la estructura al constructor.
 *   - `<entidad>_tests.js` (opcional): pruebas de la entidad. Declara
 *     `<entidad>_def_tests` y `<entidad>_pruebas`, que alimentan la batería
 *     de tests del botón TEST.
 *
 * Para añadir una entidad nueva:
 *
 *   1. Crea `app/<entidad>/estructura_<entidad>.js` con
 *      `const estructura_<entidad> = { ... };`.
 *   2. Crea `app/<entidad>/<entidad>_Class.js` con la clase:
 *      `class <entidad> extends General_Entity_Class { constructor(esTest = 'no') { super(estructura_<entidad>, esTest); } }`.
 *   3. Si quieres tests, crea `app/<entidad>/<entidad>_tests.js`.
 *   4. Ejecuta `node generar_indice.js`: el manifest y el menú se actualizan
 *      solos, no hay que tocar `index.html`.
 *
 * El motor de la interfaz adapta esta definición a su esquema interno
 * (html -> control, db -> clave/tipo, rules -> validaciones por acción).
 *
 * La estructura oficial no se modifica: solo se usa tal cual para describir la
 * entidad. La clase general resuelve entidades fuertes; si una entidad es débil
 * o necesita un manejo propio, se refactoriza (override) el método necesario en
 * su clase específica, manteniendo el comportamiento general intacto.
 */

/**
 * Estructura completa de una entidad.
 *
 * @typedef {Object} EstructuraEntidad
 * @property {string} entity Nombre de la entidad (obligatorio). Se usa como
 *   nombre de clase, en los formularios, en el backend y en la tabla.
 * @property {Object<string, Atributo>} attributes Descripción de cada
 *   atributo de la entidad (obligatorio). La clave es el nombre del atributo.
 * @property {Array<string>} [columnasamostrar] Atributos que se muestran como
 *   columnas de la tabla. Por defecto, todos.
 * @property {Array<string>} [mostrarespecial] Atributos con representación
 *   especial (por ejemplo, la miniatura de un fichero subido).
 */

/**
 * Descripción de un atributo de la entidad.
 *
 * @typedef {Object} Atributo
 * @property {Html} html Cómo se dibuja el control en el formulario.
 * @property {Db} db Qué representa el atributo en la base de datos.
 * @property {Rules} rules Reglas de validación por acción.
 */

/**
 * Representación HTML del atributo.
 *
 * @typedef {Object} Html
 * @property {string} tag Etiqueta del control: `input`, `select`, `textarea`...
 * @property {string} [label] Etiqueta visible del campo. Por defecto, el
 *   nombre del atributo.
 * @property {string} [type] Tipo del `input`: `text`, `file`, `date`, `number`,
 *   `password`... Obligatorio cuando el tag es `input`.
 * @property {Array<string|Object>} [options] Valores del enumerado. Obligatorio
 *   cuando el tag es un `select` de enumerado (cada opción puede ser un valor
 *   o `{ value, label }`).
 * @property {number} [rows] Filas del `textarea`. Obligatorio con `textarea`.
 * @property {number} [columns] Columnas del `textarea`. Obligatorio con `textarea`.
 * @property {boolean} [multiple] Si el control admite varios valores (select
 *   múltiple, input file múltiple, checkbox múltiple...).
 * @property {number} [component_visible_size] Tamaño visible del campo.
 * @property {*} [default_value] Valor inicial del campo cuando está vacío
 *   (normalmente en la acción ADD).
 */

/**
 * Información del atributo en la base de datos.
 *
 * @typedef {Object} Db
 * @property {boolean} [is_pk] Si el atributo es clave primaria.
 * @property {boolean} [is_autoincrement] Si el atributo es autoincremental.
 * @property {Object<string, boolean>} [is_null] Si el atributo admite nulo en
 *   cada acción (`ADD`, `EDIT`, `SEARCH`...). `false` significa "obligatorio".
 * @property {Array<string>} type Tipo básico del dato en el gestor:
 *   `int`, `real`, `string`, `boolean`, `date`, `datetime`... Un enumerado
 *   suele declararse como `string`.
 * @property {boolean} [is_fk] Si el atributo es clave foránea.
 * @property {string} [reference_entity] Entidad a la que apunta la FK.
 * @property {string} [reference_key] Clave de la entidad referenciada.
 * @property {string} [option_label] Atributo de la entidad referenciada que se
 *   muestra en las opciones del select.
 */

/**
 * Reglas de validación del atributo.
 *
 * @typedef {Object} Rules
 * @property {Object<string, Validations>} validations Validaciones por acción
 *   (`ADD`, `EDIT`, `SEARCH`). No hace falta declarar una acción sin reglas.
 */

/**
 * Conjunto de reglas atómicas de una acción.
 *
 * Cada regla es un array `[parámetro, códigoError]`: el primer elemento es el
 * valor que se comprueba y el segundo (opcional) el código de error que se
 * muestra si no se cumple.
 *
 * @typedef {Object} Validations
 * @property {Array} [min_size] Tamaño mínimo del valor.
 * @property {Array} [max_size] Tamaño máximo del valor.
 * @property {Array} [exp_reg] Formato del valor (expresión regular).
 * @property {Array} [exist_file] Comprueba que el fichero existe.
 * @property {Array} [max_size_file] Tamaño máximo del fichero subido.
 * @property {Array} [type_file] Tipo mime admitido para el fichero.
 * @property {Array} [format_name_file] Formato del nombre del fichero.
 * @property {Array} [personalized] Activa una validación propia de la clase de
 *   la entidad. El primer elemento es el método a invocar: un string con su
 *   nombre (`['validarLetraDNI']`) o `true` para usar `personalize_<atributo>`.
 *   El segundo (opcional) es el código de error. El método no recibe argumentos:
 *   lee el campo del DOM y devuelve `true` si es válido o el código de error si
 *   no. Se aplica en ADD, EDIT y SEARCH.
 *
 * @example <caption>Estructura de una entidad</caption>
 * // app/usuario/estructura_usuario.js
 * const estructura_usuario = {
 *     entity: 'usuario',
 *     attributes: {
 *         dni: {
 *             html: { tag: 'input', label: 'DNI', type: 'text' },
 *             db: {
 *                 is_pk: true,
 *                 type: ['int'],
 *                 is_null: { ADD: false, EDIT: false, SEARCH: true }
 *             },
 *             rules: {
 *                 validations: {
 *                     ADD:  { min_size: [9], max_size: [9], personalized: ['validarLetraDNI'] },
 *                     EDIT: { min_size: [9], max_size: [9], personalized: ['validarLetraDNI'] }
 *                 }
 *             }
 *         },
 *         id_rol: {
 *             html: { tag: 'select', label: 'Rol', options: [] },
 *             db: {
 *                 is_fk: true,
 *                 reference_entity: 'rol',
 *                 option_label: 'rol_name',
 *                 type: ['int'],
 *                 is_null: { ADD: false, EDIT: false, SEARCH: true }
 *             },
 *             rules: { validations: { ADD: { min_size: [1] }, EDIT: { min_size: [1] } } }
 *         }
 *     },
 *     columnasamostrar: ['dni', 'id_rol'],
 *     mostrarespecial: []
 * };
 *
 * @example <caption>Clase de la entidad</caption>
 * // app/usuario/usuario_Class.js
 * class usuario extends General_Entity_Class {
 *     constructor(esTest = 'no') {
 *         super(estructura_usuario, esTest);
 *     }
 * }
 */
