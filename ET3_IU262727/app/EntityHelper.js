/**
 * EntityHelper — conecta el esquema de una entidad con UI, validación, backend y tabla.
 *
 * Una clase de entidad (que extiende General_Entity_Class / AbstractEntidad) crea
 * `new EntityHelper(this)`. El helper, sin que la entidad reescriba nada:
 *  - crea `dom` (entity_dom_fields), `validations` (Validations) y `access_functions` (ExternalAccess),
 *  - genera `<ACCION>_<campo>_validation` y `<ACCION>_submit_<nombreentidad>`,
 *  - provee formularios ADD/EDIT/SEARCH/DELETE/SHOWCURRENT (`CreateFormal`, `manual_form_creation`...),
 *  - `crearTablaDatos`, formateo `dd/mm/yyyy`, resolución de claves foráneas (`Relaciones`),
 *  - SEARCH/ADD/EDIT/DELETE, idiomas, etc.
 * Las validaciones propias se activan con la flag `personalized` de la estructura.
 * El método se busca en la clase de la entidad por convención:
 * `personalized_<campo>` o su alias `specialized_<campo>` (ver resolverPersonalized).
 *
 * Flujo típico: la entidad se construye -> el helper prepara dom, validaciones y
 * métodos -> SEARCH pide datos al backend -> se pinta la tabla o la matriz.
 */
class EntityHelper {
    /**
     * Connects an entity's field definitions to shared UI, validation, backend,
     * and table behavior.
     * @param {Object} entidad Entity instance managed by this helper.
     */
    constructor(entidad) {
        this.entidad = entidad;

        // Fill in common entity settings only when the entity did not define them.
        if (!entidad.nombreentidad) {
            entidad.nombreentidad = entidad.constructor.name;
        }
        if (!entidad.atributos) {
            entidad.atributos = (entidad.fields || []).map((field) => field.name);
        }
        if (!entidad.columnasamostrar || entidad.columnasamostrar.length === 0) {
            entidad.columnasamostrar = (entidad.fields || []).map((field) => field.name);
        }
        // mostrarespecial es opcional: si la clase no lo declara (ni en la
        // estructura ni como propiedad), se deriva de los campos foto/file
        // y de las contrapartidas nuevo_<campo> de tipo file. Un [] declarado
        // a proposito (mostrarespecialDeclarado) se respeta tal cual.
        if (!Array.isArray(entidad.mostrarespecial) ||
            (entidad.mostrarespecial.length === 0 && !entidad.mostrarespecialDeclarado)) {
            const camposEntidad = entidad.fields || [];
            const derivadas = camposEntidad
                .filter((field) => !/^nuevo_/.test(field.name) && (/foto|file/i.test(field.name) ||
                    camposEntidad.some((otro) => otro.type === 'file' && otro.name === `nuevo_${field.name}`)))
                .map((field) => field.name);
            entidad.mostrarespecial = Array.from(new Set([
                ...(Array.isArray(entidad.mostrarespecial) ? entidad.mostrarespecial : []),
                ...derivadas
            ]));
        }

        // El helper completa lo que la entidad no haya definido y conecta las
        // utilidades que usan todos los formularios.
        entidad.dom = new entity_dom_fields();

        
        entidad.validations = new Validations();
        entidad.access_functions = new ExternalAccess();

        // Set up the reusable behavior once the entity has its default properties.
        this.obtenerIdInstancia();
        this.generateValidationMethods();
        this.generateSubmitHandlers();
        this.bindEntityMethods();
        this.setupEscKeyListener();
        this.setupEnterKeyListener();
    }

    /**
     * Identificador único de esta instancia de entidad. El formulario
     * compartido (#form_iu) se marca con él al crearse: así SEARCH solo
     * consume un formulario si lo creó ESTA instancia, nunca el que haya
     * quedado de la entidad anterior al cambiar de clase.
     * @returns {number} Id de instancia.
     */
    obtenerIdInstancia() {
        if (this._instanciaId === undefined) {
            EntityHelper._contadorInstancias = (EntityHelper._contadorInstancias || 0) + 1;
            this._instanciaId = EntityHelper._contadorInstancias;
            this.entidad._et3InstanceId = this._instanciaId;
        }
        return this._instanciaId;
    }

    /**
     * true si esta sigue siendo la entidad activa en la página. Las
     * respuestas async (SEARCH, FK…) de una instancia anterior a un cambio
     * de entidad se descartan con esto en vez de sobrescribir el DOM.
     * @returns {boolean} true si es la entidad actual (o no hay ninguna marcada).
     */
    esEntidadActual() {
        return typeof window === 'undefined' || !window.entidad || window.entidad === this.entidad;
    }

    /**
     * Vacía el contenedor compartido de formularios. Se usa al cambiar de
     * entidad y antes de preparar un ADD/SEARCH: si la preparación falla,
     * nunca queda visible el formulario anterior (p. ej. un EDIT con la
     * clave en solo lectura) haciéndose pasar por el nuevo.
     * @returns {void}
     */
    limpiarFormularioAnterior() {
        const contenedor = document.getElementById('contenedor_IU_form');
        if (contenedor) contenedor.replaceChildren();
    }

    /**
     * Exposes helper methods on the entity object for use by the UI.
     * @returns {void}
     */
    bindEntityMethods() {
        // Se copian en la entidad para que el HTML generado pueda llamarlas
        // como `entidad.createForm_ADD()`.
        [
            'manual_form_creation',
            'mostrar_error_campo',
            'mostrar_exito_campo',
            'peticionBackGeneral',
            'SEARCH',
            'ADD',
            'EDIT',
            'DELETE',
            'crearTablaDatos',
            'CreateForm',
            'createForm_ADD',
            'createForm_SEARCH',
            'createForm_EDIT',
            'createForm_DELETE',
            'createForm_SHOWCURRENT',
            'cambiarmostrarespecial',
            'actualizarEnlaceFotoFormulario'
        ].forEach((methodName) => {
            this.entidad[methodName] = (...args) => this[methodName](...args);
        });
        this.entidad.dom.abrirModalError = (errorMsg) => this.abrirModalError(errorMsg);
        this.entidad.dom.mostrarocultarcolumnas = (columnasamostrar, atributos) =>
            this.mostrarocultarcolumnas(columnasamostrar, atributos);
    }

    /**
     * Sends a backend request, paging SEARCH requests to retrieve all rows.
     * Other actions are sent once with the supplied form data.
     * @param {string} formulario Form element ID, or an empty string for no form.
     * @param {string} controlador Entity/controller name.
     * @param {string} action Backend action to perform.
     * @param {Object|null} [datosextra=null] Additional request fields.
     * @returns {Promise<Object>} Backend response, including all SEARCH rows.
     */
    async peticionBackGeneral(formulario, controlador, action, datosextra = null) {
        const restaurarFechas = this.convertirFechasParaBackend(formulario);

        try {
            const request = (extra) => this.entidad.access_functions.peticionBackGeneral(
                formulario,
                controlador,
                action,
                extra
            );
            if (String(action).toUpperCase() !== 'SEARCH') {
                return await request(datosextra);
            }

            // El backend devuelve como máximo `filaspagina` filas por petición.
            // Se piden páginas de 100 hasta que una venga incompleta.
            const pageSize = 100;
            const rows = [];
            let response;

            // Ask for successive pages until the server returns fewer than 100 rows.
            for (let offset = 0; ; offset += pageSize) {
                response = await request({
                    ...(datosextra || {}),
                    empieza: offset,
                    filaspagina: pageSize
                });

                if (response && response.code === 'RECORDSET_VACIO') {
                    if (rows.length === 0) return response;
                    break;
                }
                if (!response || response.code !== 'RECORDSET_DATOS' || !Array.isArray(response.resource)) {
                    throw new Error(
                        response && response.code
                            ? `La búsqueda de ${controlador} falló: ${response.code}.`
                            : `La búsqueda de ${controlador} devolvió una respuesta no válida.`
                    );
                }

                rows.push(...response.resource);
                // A short page means there are no more records to fetch.
                if (response.resource.length < pageSize) break;
            }

            if (rows.length === 0) {
                return { ...response, code: 'RECORDSET_VACIO', resource: [] };
            }
            return { ...response, code: 'RECORDSET_DATOS', resource: rows };
        } finally {
            restaurarFechas();
        }
    }

    /**
     * Convierte temporalmente las fechas del calendario (dd/mm/aaaa) al formato
     * de la base de datos (aaaa-mm-dd) antes de enviar el formulario.
     * Las entidades cuyo backend ya convierte las fechas lo declaran con
     * `convertirFechasBackend: false` en su estructura (o en la clase).
     * @param {string} formulario Id del formulario, o ''.
     * @returns {Function} Restaura los valores originales del formulario.
     */
    convertirFechasParaBackend(formulario) {
        const convertirFechas = this.entidad.convertirFechasBackend !== undefined
            ? this.entidad.convertirFechasBackend
            : (this.entidad.estructura && this.entidad.estructura.convertirFechasBackend !== undefined
                ? this.entidad.estructura.convertirFechasBackend : true);
        if (!formulario || convertirFechas === false) return () => {};

        // El calendario trabaja en dd/mm/aaaa, pero la base de datos espera
        // aaaa-mm-dd. Se cambia temporalmente y se restaura al terminar.
        const cambios = [];
        (this.entidad.fields || []).filter((field) => field.datePicker).forEach((field) => {
            const input = document.getElementById(field.name);
            if (!input || typeof input.value !== 'string') return;
            const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(input.value.trim());
            if (!match) return;
            cambios.push({ input, original: input.value });
            input.value = `${match[3]}-${match[2]}-${match[1]}`;
        });

        return () => cambios.forEach(({ input, original }) => { input.value = original; });
    }

    /**
     * Registers one page-level Enter handler to submit the visible form.
     * @returns {void}
     */
    setupEnterKeyListener() {
        // Un único listener global: no hace falta registrar uno por entidad.
        if (EntityHelper.enterListenerRegistered) return;
        EntityHelper.enterListenerRegistered = true;
    
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.keyCode === 13) {
                const target = event.target;
                const tagName = target ? target.tagName.toLowerCase() : '';
    
                // Allow standard newline behavior only inside <textarea> or contenteditable elements
                if (tagName === 'textarea' || (target && target.isContentEditable)) {
                    return;
                }
    
                // Check if the form modal (Div_IU_form) is currently open and visible
                const formContainer = document.getElementById('Div_IU_form');
                if (formContainer && formContainer.style.display !== 'none') {
                    // Prevent browser default actions (such as toggling <select> dropdowns)
                    event.preventDefault();
    
                    const submitButton = document.getElementById('submit_button') || 
                                         formContainer.querySelector('button[type="submit"]');
    
                    if (submitButton && !submitButton.disabled) {
                        submitButton.click();
                    } else {
                        const form = document.getElementById('form_iu');
                        if (form) {
                            if (typeof form.requestSubmit === 'function') {
                                form.requestSubmit();
                            } else {
                                form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
                            }
                        }
                    }
                }
            }
        });
    }
    
    /**
     * Registers one Escape-key handler to close open forms and error overlays.
     * @returns {void}
     */
    setupEscKeyListener() {
        // Escape cierra el formulario y el modal de error, como en un diálogo.
        // Evita registrar múltiples listeners si se instancian varias entidades
        if (EntityHelper.escapeListenerRegistered) return;
        EntityHelper.escapeListenerRegistered = true;

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' || event.keyCode === 27) {
                // Cerrar formulario principal
                const formContainer = document.getElementById('Div_IU_form');
                if (formContainer && formContainer.style.display !== 'none') {
                    this.entidad.dom.hide_element('Div_IU_form');
                }

                // Cerrar modal de error si está visible
                const errorModal = document.getElementById('error_action_modal') || document.getElementById('modalError');
                const overlay = document.getElementById('modal_action_overlay');
                if (errorModal) errorModal.style.display = 'none';
                if (overlay) overlay.style.display = 'none';

            }
        });
    }

    /**
     * Displays a field validation error and refreshes translated text.
     * @param {string} id Field identifier.
     * @param {string} codigoerror Validation error code.
     * @returns {void}
     */
    mostrar_error_campo(id, codigoerror) {
        const spanError = document.getElementById('span_error_' + id);
        if (spanError) {
            spanError.style.display = 'inline';
        }
    
        const aError = document.getElementById('error_' + id);
        if (aError) {
            aError.className = codigoerror;
            const textoTraducido = (window.traduccion && window.traduccion[codigoerror])
                ? window.traduccion[codigoerror]
                : codigoerror;
            aError.textContent = textoTraducido;
        }
    
        const input = document.getElementById(id);
        if (input) {
            input.style.borderBlockColor = 'red';
        }
    
        const acInput = document.getElementById('ac_input_' + id);
        if (acInput) {
            acInput.style.borderBlockColor = 'red';
        }
    }

    mostrar_exito_campo(id) {
        const spanError = document.getElementById('span_error_' + id);
        if (spanError) {
            spanError.style.display = 'none';
        }
    
        const aError = document.getElementById('error_' + id);
        if (aError) {
            aError.className = '';
            aError.innerHTML = '';
        }
    
        const input = document.getElementById(id);
        if (input) {
            input.style.borderBlockColor = 'green';
        }
    
        const acInput = document.getElementById('ac_input_' + id);
        if (acInput) {
            acInput.style.borderBlockColor = 'green';
        }
    }
    
    // Show the app's error dialog. The fallback IDs support older App markup.
    abrirModalError(errorMsg) {
        // Buscar los elementos compatibles con el HTML de la aplicación
        const modal = document.getElementById('error_action_modal') || document.getElementById('modalError');
        const overlay = document.getElementById('modal_action_overlay');
        const msgElem = document.getElementById('error_action_msg') || document.getElementById('mensajeErrorModal');

        if (modal) modal.style.display = 'block';
        if (overlay) overlay.style.display = 'block';

        if (msgElem) {
            msgElem.className = errorMsg;

            const textoTraducido = (window.traduccion && window.traduccion[errorMsg])
                ? window.traduccion[errorMsg]
                : errorMsg;

            msgElem.textContent = textoTraducido;
        }

        if (typeof setLang === 'function') {
            setLang();
        }
    };

    /**
     * Restores encoded line breaks in string fields from a backend record.
     * @param {Object|null} row Backend record to normalize.
     * @returns {Object|null} A shallow copy with decoded line breaks, or the input.
     */
    cleanRowData(row) {
        if (!row) return row;
        const clean = { ...row };
        for (let key in clean) {
            if (typeof clean[key] === 'string') {
                clean[key] = clean[key]
                    .replace(/&#13;&#10;/g, '\n')
                    .replace(/&#10;/g, '\n')
                    .replace(/&#13;/g, '\n');
            }
        }
        return clean;
    }

    /**
     * Removes newlines and trims text fields before the form is submitted.
     * @returns {void}
     */
    sanitizeFormInputs() {
        // El backend no debería recibir saltos de línea ni espacios sobrantes en
        // campos de texto; se limpian antes de enviar.
        const form = document.getElementById('form_iu');
        if (!form) return;
    
        const inputs = form.querySelectorAll('input[type="text"], textarea');
        inputs.forEach(input => {
            if (input.value) {
                // Replace newlines/carriage returns with a single space and trim
                input.value = input.value.replace(/[\r\n]+/g, ' ').trim();
            }
        });
    }
    
    /**
     * Adds row actions, renders special values, and displays the data table.
     * @param {Array<Object>} datos Records to render.
     * @param {Array<string>} mostrarespecial Field names requiring special rendering.
     * @returns {void}
     */
    crearTablaDatos(datos, mostrarespecial) {
        if (!datos || datos.length === 0) return;
    
        // Se trabaja sobre copias para no modificar las filas originales que se
        // pasan a los formularios de EDIT/DELETE/SHOWCURRENT.
        const misdatos = datos.map((row) => ({ ...row }));
    
        // --- Formateo de celdas: fecha en formato latino + resolución de claves foráneas (nombre) ---
        const campos = this.entidad.fields || [];
        for (var i = 0; i < misdatos.length; i++) {
            for (const clave in misdatos[i]) {
                const valorOriginal = misdatos[i][clave];
                if (typeof valorOriginal === 'object') continue;
                // 1) Fechas en formato latino dd/mm/yyyy: segun el campo declarado
                // en la estructura (datePicker), no por el nombre de la clave.
                const campo = campos.find(f => f.name === clave);
                if ((campo && campo.datePicker) || (!campo && /fecha/i.test(clave))) {
                    misdatos[i][clave] = this.formatearFechaLatina(valorOriginal);
                }
                // 2) Claves foráneas: mostrar la etiqueta (nombre), no la clave cruda
                if (campo && campo.isFK) {
                    misdatos[i][clave] = this.resolverEtiquetaFK(campo, valorOriginal);
                }
            }
        }
    
        // Cada fila lleva sus botones de acción. Las entidades de solo lectura
        // pueden limitarlos con `accionesPermitidas`.
        const accionesPermitidas = this.entidad.accionesPermitidas || ['EDIT', 'DELETE', 'SHOWCURRENT'];
        for (var i = 0; i < misdatos.length; i++) {
            if (accionesPermitidas.includes('EDIT')) {
                misdatos[i]['EDIT'] = `<button type="button" class="toolbar-button row-action" title="Editar" aria-label="Editar" onclick="entidad.createForm_EDIT(entidad.datos[${i}]);"><img src="./iconos/EDIT.png" alt=""></button>`;
            }
            if (accionesPermitidas.includes('DELETE')) {
                misdatos[i]['DELETE'] = `<button type="button" class="toolbar-button row-action" title="Eliminar" aria-label="Eliminar" onclick="entidad.createForm_DELETE(entidad.datos[${i}]);"><img src="./iconos/DELETE.png" alt=""></button>`;
            }
            if (accionesPermitidas.includes('SHOWCURRENT')) {
                misdatos[i]['SHOWCURRENT'] = `<button type="button" class="toolbar-button row-action" title="Ver detalles" aria-label="Ver detalles" onclick="entidad.createForm_SHOWCURRENT(entidad.datos[${i}]);"><img src="./iconos/SHOWCURRENT.png" alt=""></button>`;
            }
        }
    
        // Fotos/ficheros se sustituyen por una vista previa (o un enlace).
        if (mostrarespecial && mostrarespecial.length > 0) {
            for (var i = 0; i < misdatos.length; i++) {
                for (var clave in misdatos[i]) {
                    if (mostrarespecial.includes(clave)) {
                        misdatos[i][clave] = this.entidad.cambiarmostrarespecial(clave, misdatos[i][clave]);
                    }
                }
            }
        }
    
        // Extract keys that were actually rendered in the DOM table
        const actualTableKeys = Object.keys(misdatos[0] || {});
    
        // Filter out form-only upload fields (type 'file' or starting with 'nuevo_')
        const fileFields = (this.entidad.fields || [])
            .filter((field) => field.type === 'file' || field.name.startsWith('nuevo_'))
            .map((field) => field.name);
    
        // Keep ONLY attributes and columnasamostrar that exist in the DOM table
        const validAtributos = (this.entidad.atributos || [])
            .filter((attr) => actualTableKeys.includes(attr) && !fileFields.includes(attr));
    
        const validColumnas = (this.entidad.columnasamostrar || [])
            .filter((col) => actualTableKeys.includes(col) && !fileFields.includes(col));
    
        // Render data and safely set column visibility
        this.entidad.dom.showData('IU_manage_table', misdatos);
        this.entidad.dom.crearSeleccionablecolumnas(validColumnas, validAtributos);
        this.entidad.dom.mostrarocultarcolumnas(validColumnas, validAtributos);
    
        if (typeof setLang === 'function') setLang();
    }

    /**
     * Normaliza cualquier fecha a formato latino dd/mm/yyyy. Conserva valores no reconocidos.
     * Acepta ISO (aaaa-mm-dd), dd/mm/aaaa y dd.mm.aaaa.
     */
    formatearFechaLatina(valor) {
        if (valor === null || valor === undefined) return valor;
        const pad = n => String(n).padStart(2, '0');
        if (valor instanceof Date && !isNaN(valor.getTime())) {
            return pad(valor.getDate()) + '/' + pad(valor.getMonth() + 1) + '/' + valor.getFullYear();
        }
        const v = String(valor).trim();
        if (v === '') return v;
        let m;
        // ISO YYYY-MM-DD / YYYY/MM/DD (con hora opcional)
        m = v.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:[T ].*)?$/);
        if (m) return pad(m[3]) + '/' + pad(m[2]) + '/' + m[1];
        // dd/mm/yyyy o dd-mm-yyyy
        m = v.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
        if (m) return pad(m[1]) + '/' + pad(m[2]) + '/' + m[3];
        // dd.mm.yyyy
        m = v.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
        if (m) return pad(m[1]) + '/' + pad(m[2]) + '/' + m[3];
        return v;
    }

    /**
     * Resuelve una clave foránea a su etiqueta visible (nombre), no a la clave cruda.
     * Usa las opciones cargadas (field.options), el registro Relaciones o datos anidados.
     */
    // Orden de resolución: opciones ya cargadas -> registro de relaciones -> valor crudo.
    resolverEtiquetaFK(campo, valor) {
        if (valor === null || valor === undefined || valor === '') return valor;
        if (typeof valor === 'object') return valor; // normalizeRowData ya lo aplanó; no tocar
        const opciones = Array.isArray(campo.options) ? campo.options : [];
        // opciones como {value,label}
        let opt = opciones.find(o => o && typeof o === 'object' && String(o.value) === String(valor));
        if (opt && opt.label) return opt.label;
        // opciones como valor simple
        if (opciones.includes(valor)) return valor;
        // registro global de relaciones
        if (typeof Relaciones !== 'undefined') {
            const rel = Relaciones.para(this.entidad.nombreentidad, campo.name)
                || Relaciones.desdeCampo(this.entidad.nombreentidad, campo);
            if (rel) {
                const resuelto = rel.resolverEtiqueta(valor, opciones.map(o => (typeof o === 'object' ? { ...o, [rel.destinoClave]: o.value, [rel.etiqueta || 'label']: o.label } : o)));
                if (resuelto !== valor) return resuelto;
            }
        }
        return valor;
    }

    /**
     * Toggles columns on the current entity table without assuming every header
     * exists in the document.
     * @param {Array<string>} columnasamostrar Field names to keep visible.
     * @param {Array<string>} atributos Field names represented by the table.
     * @returns {void}
     */
    mostrarocultarcolumnas(columnasamostrar, atributos) {
        // Se comprueba cada celda en el DOM porque puede haber columnas que no
        // se hayan llegado a pintar.
        const table = document.querySelector('#IU_manage_table table');
        if (!table) return;

        const visibleColumns = new Set(columnasamostrar || []);
        (atributos || []).forEach((atributo) => {
            const display = visibleColumns.has(atributo) ? '' : 'none';
            const headerClass = `tabla-th-${atributo}`;
            const cellClass = `tabla-td-${atributo}`;
            const header = Array.from(table.querySelectorAll('th'))
                .find((element) => element.classList.contains(headerClass));
            if (header) header.style.display = display;

            table.querySelectorAll('td').forEach((cell) => {
                if (cell.classList.contains(cellClass)) cell.style.display = display;
            });
        });
    }
    
    /**
     * Fetches all records for an entity, for foreign-key options and relation matrices.
     * @param {string} entityName Entity/controller name to query.
     * @returns {Promise<Array<Object>>} Retrieved entity records.
     */
    async fetchEntityRows(entityName) {
        const response = await this.entidad.peticionBackGeneral(
            '',
            entityName,
            'SEARCH'
        );
        return response.code === 'RECORDSET_DATOS' ? response.resource : [];
    }

    /**
     * Loads and assigns options for all foreign-key select fields.
     * @returns {Promise<void>}
     */
    async loadForeignKeyOptions() {
        // Por cada FK se piden las filas de la entidad destino y se construyen
        // opciones {value,label}; así los formularios muestran nombres, no IDs.
        const foreignKeyFields = (this.entidad.fields || []).filter((field) => field.isFK);
        await Promise.all(foreignKeyFields.map(async (field) => {
            const referenceEntity = field.referenceEntity || field.name.replace(/^id_/, '');
            if (referenceEntity === field.name) {
                throw new Error(`No se pudo determinar la entidad referenciada por ${field.name}.`);
            }

            const response = await this.entidad.peticionBackGeneral(
                '',
                referenceEntity,
                'SEARCH'
            );
            if (!response || response.code !== 'RECORDSET_DATOS' || !Array.isArray(response.resource)) {
                throw new Error(
                    response && response.code
                        ? `No se pudieron cargar los registros de ${referenceEntity}: ${response.code}.`
                        : `No se pudieron cargar los registros de ${referenceEntity}.`
                );
            }

            const referenceKey = field.referenceKey || field.name;
            // Prefer an explicitly configured label; otherwise choose a safe, readable field.
            const labelField = field.optionLabel || Object.keys(response.resource[0] || {})
                .find((key) => key !== referenceKey && !key.startsWith('id_') &&
                    !/password|contrasena/i.test(key));
            field.options = response.resource.map((record) => {
                const value = record[referenceKey];
                if (value === undefined || value === null || value === '') {
                    throw new Error(`Un registro de ${referenceEntity} no contiene ${referenceKey}.`);
                }
                const label = labelField && labelField !== referenceKey && record[labelField] !== undefined
                    ? String(record[labelField])
                    : String(value);
                return { value: String(value), label: String(label) };
            });
        }));
    }

    /**
     * Loads foreign-key options before a form is displayed.
     * @returns {Promise<boolean>} Whether form preparation succeeded.
     */
    async prepareForeignKeyForm() {
        try {
            await this.loadForeignKeyOptions();
            return true;
        } catch (error) {
            console.error(`No se pudieron cargar las claves foráneas de ${this.entidad.nombreentidad}.`, error);
            if (this.esEntidadActual()) {
                this.entidad.dom.abrirModalError(error.message || 'No se pudieron cargar las opciones relacionadas.');
            }
            return false;
        }
    }

    /**
     * Resolves a relation-matrix label from translations or a fallback.
     * @param {string} entityName Translation key suffix.
     * @param {string} fallback Default label when no translation exists.
     * @returns {string} Translated or fallback label.
     */
    getRelationLabel(entityName, fallback) {
        const key = `matrix_${entityName}`;
        return window.traduccion && window.traduccion[key]
            ? window.traduccion[key]
            : fallback;
    }

    /**
     * Reads active values from a relation-search form.
     * @param {HTMLFormElement} form Relation-search form.
     * @returns {Object<string, string>} Non-empty field filters.
     */
    getRelationSearchFilters(form) {
        return (this.entidad.fields || [])
            .filter((field) => field.isFK)
            .reduce((filters, field) => {
                const element = form && form.elements.namedItem(field.name);
                const value = element && typeof element.value === 'string'
                    ? element.value.trim()
                    : '';
                if (value) filters[field.name] = value;
                return filters;
            }, {});
    }

    /**
     * Una entidad es tabla de relación cuando todos sus campos son claves
     * foráneas (mínimo dos). Una clase puede forzarlo o desactivarlo con
     * `this.esTablaRelacion = true|false` en su constructor.
     * @returns {boolean} true si la entidad representa una tabla de relación.
     */
    esTablaRelacion() {
        if (typeof this.entidad.esTablaRelacion === 'boolean') {
            return this.entidad.esTablaRelacion;
        }
        const fields = this.entidad.fields || [];
        const foreignKeys = fields.filter((field) => field.isFK);
        return foreignKeys.length >= 2 && foreignKeys.length === fields.length;
    }

    /**
     * Filters relation records by the supplied field values.
     * @param {Array<Object>} rows Records to filter.
     * @param {Object<string, string>} filters Search filters.
     * @param {string} fieldName Entity field used to resolve each record's value.
     * @returns {Array<Object>} Records matching every filter.
     */
    filterRelationRows(rows, filters, fieldName) {
        const filterValue = filters[fieldName];
        if (!filterValue) return rows;

        return rows.filter((row) =>
            this.normalizeRelationId(this.getRecordValue(row, fieldName)) === filterValue
        );
    }

    /**
     * Loads relation data and renders the appropriate assignment matrix.
     * @param {Object<string, string>} [searchFilters={}] Optional record filters.
     * @returns {Promise<void>}
     */
    async renderRelationMatrix(searchFilters = {}) {

        // La matriz especifica se declara en la estructura de cada clase
        // (matrizRelacion: {tipo, filas, columnas, rol?}, por reference_entity
        // de sus FK). Sin esa declaracion se usa la matriz dinamica generica:
        // el motor no hardcodea nombres de entidad.
        const config = this.entidad.estructura && this.entidad.estructura.matrizRelacion;
        if (!config) {
            return this.renderDynamicRelationMatrix(searchFilters);
        }
        const fkFields = (this.entidad.fields || []).filter((field) => field.isFK);
        const campoFilas = fkFields.find((field) => field.referenceEntity === config.filas);
        const campoColumnas = fkFields.find((field) => field.referenceEntity === config.columnas);
        const campoRol = config.rol
            ? fkFields.find((field) => field.referenceEntity === config.rol)
            : null;
        if (!campoFilas || !campoColumnas) {
            console.error(`[matrizRelacion] ${this.entidad.nombreentidad}: la configuracion ` +
                `matrizRelacion (${JSON.stringify(config)}) no coincide con sus claves foraneas ` +
                `(${fkFields.map((f) => f.referenceEntity).join(', ')}); se usa la matriz dinamica.`);
            return this.renderDynamicRelationMatrix(searchFilters);
        }
        const campos = { campoFilas, campoColumnas, campoRol };

        const tableContainer = document.getElementById('IU_manage_table');
        if (!tableContainer) return;
        tableContainer.style.display = 'block';

        tableContainer.innerHTML = '';
        const status = document.createElement('p');
        status.className = 'relation-matrix-status';
        status.setAttribute('role', 'status');
        status.textContent = this.getRelationLabel('loading', 'Cargando relaciones...');
        tableContainer.appendChild(status);

        const [allFunctionalities, allActions, allRoles] = await Promise.all([
            this.fetchEntityRows(config.filas),
            this.fetchEntityRows(config.columnas),
            campoRol ? this.fetchEntityRows(config.rol) : Promise.resolve([])
        ]);

        // Apply filters locally to the lists used in the matrix.
        const functionalities = this.filterRelationRows(
            allFunctionalities,
            searchFilters,
            campoFilas.name
        );
        const actions = this.filterRelationRows(allActions, searchFilters, campoColumnas.name);
        const roles = campoRol ? this.filterRelationRows(allRoles, searchFilters, campoRol.name) : [];
        const records = this.entidad.datos || [];
        const pairs = [];
        functionalities.forEach((functionality) => {
            actions.forEach((action) => {
                pairs.push({ functionality, action });
            });
        });

        tableContainer.innerHTML = '';
        const heading = document.createElement('p');
        heading.className = 'relation-matrix-description';
        heading.textContent = config.tipo === 'asignacion'
            ? this.getRelationLabel('functionality_action_help', 'Marca una casilla para asignar una acción a una funcionalidad.')
            : this.getRelationLabel('role_assignment_help', 'Marca una casilla para asignar la combinación funcionalidad-acción a un rol.');
        tableContainer.appendChild(heading);

        if (config.tipo === 'asignacion') {
            this.renderFunctionalityActionMatrix(tableContainer, functionalities, actions, records, status, campos);
        } else {
            this.renderRoleAssignmentSelector(tableContainer, roles, pairs, records, status, campos);
        }
    }

    /**
     * Matriz dinámica para cualquier tabla de relación detectada por sus FK.
     * Con dos claves foráneas dibuja una matriz fila x columna; con más de dos,
     * una lista de relaciones con alta y borrado.
     * @param {Object<string, string>} [searchFilters={}] Filtros del formulario.
     * @returns {Promise<void>}
     */
    async renderDynamicRelationMatrix(searchFilters = {}) {
        const tableContainer = document.getElementById('IU_manage_table');
        if (!tableContainer) return;
        tableContainer.style.display = 'block';

        tableContainer.innerHTML = '';
        const status = document.createElement('p');
        status.className = 'relation-matrix-status';
        status.setAttribute('role', 'status');
        status.textContent = this.getRelationLabel('loading', 'Cargando relaciones...');
        tableContainer.appendChild(status);

        // Cada FK es una dimensión: se cargan sus entidades para mostrar nombres.
        const relationFields = (this.entidad.fields || []).filter((field) => field.isFK);
        const rowsByField = {};
        await Promise.all(relationFields.map(async (field) => {
            const referenceEntity = field.referenceEntity || field.name.replace(/^id_/, '');
            const rows = await this.fetchEntityRows(referenceEntity);
            rowsByField[field.name] = this.filterRelationRows(rows, searchFilters, field.name);
        }));

        tableContainer.innerHTML = '';
        const heading = document.createElement('p');
        heading.className = 'relation-matrix-description';
        heading.textContent = this.getRelationLabel('relation_help',
            'Marca las casillas para crear o eliminar las relaciones de esta tabla.');
        tableContainer.appendChild(heading);

        // Con dos claves se dibuja una matriz; con más, una lista de relaciones.
        if (relationFields.length === 2) {
            this.renderTwoKeyRelationMatrix(
                tableContainer,
                relationFields[0], rowsByField[relationFields[0].name],
                relationFields[1], rowsByField[relationFields[1].name],
                this.entidad.datos || [], status
            );
        } else {
            this.renderRelationList(
                tableContainer, relationFields, rowsByField,
                this.entidad.datos || [], status
            );
        }
    }

    /**
     * Matriz de dos claves foráneas: filas = primer FK, columnas = segundo FK.
     * Cada casilla crea o elimina la relación en el backend.
     * @param {HTMLElement} container Contenedor de la matriz.
     * @param {Object} rowField Campo FK de las filas.
     * @param {Array<Object>} rowRecords Registros de la entidad de las filas.
     * @param {Object} columnField Campo FK de las columnas.
     * @param {Array<Object>} columnRecords Registros de la entidad de las columnas.
     * @param {Array<Object>} records Relaciones existentes.
     * @param {HTMLElement} status Elemento de estado.
     * @returns {void}
     */
    renderTwoKeyRelationMatrix(container, rowField, rowRecords, columnField, columnRecords, records, status) {
        const entityName = this.entidad.nombreentidad;
        const rowKey = rowField.referenceKey || rowField.name;
        const columnKey = columnField.referenceKey || columnField.name;

        const selected = new Set(records.map((record) => {
            const rowValue = this.normalizeRelationId(this.getRecordValue(record, rowField.name));
            const columnValue = this.normalizeRelationId(this.getRecordValue(record, columnField.name));
            return rowValue && columnValue ? this.relationKey(rowValue, columnValue) : null;
        }).filter((key) => key !== null));

        const table = document.createElement('table');
        table.className = 'relation-matrix';
        const head = table.createTHead().insertRow();
        const corner = document.createElement('th');
        corner.scope = 'col';
        corner.textContent = rowField.label;
        head.appendChild(corner);

        columnRecords.forEach((columnRecord) => {
            const th = document.createElement('th');
            th.scope = 'col';
            th.textContent = this.describeRecord(columnRecord, columnField.optionLabel, columnKey);
            head.appendChild(th);
        });

        const body = table.createTBody();
        rowRecords.forEach((rowRecord) => {
            const row = body.insertRow();
            const heading = document.createElement('th');
            heading.scope = 'row';
            heading.className = 'relation-matrix-row-heading';
            heading.textContent = this.describeRecord(rowRecord, rowField.optionLabel, rowKey);
            row.appendChild(heading);

            columnRecords.forEach((columnRecord) => {
                const cell = row.insertCell();
                const rowValue = this.normalizeRelationId(this.getRecordValue(rowRecord, rowKey));
                const columnValue = this.normalizeRelationId(this.getRecordValue(columnRecord, columnKey));
                const key = this.relationKey(rowValue, columnValue);
                const checkbox = this.createAssignmentCheckbox(
                    selected.has(key),
                    this.getRelationLabel('assign_relation', 'Asignar relación'),
                    status,
                    async (isChecked) => {
                        const request = {};
                        request[rowField.name] = rowValue;
                        request[columnField.name] = columnValue;
                        const response = await this.submitRelationChange(
                            entityName,
                            isChecked ? 'ADD' : 'DELETE',
                            request
                        );
                        if (!response.ok) {
                            throw new Error(response.code || 'No se pudo guardar la relación.');
                        }
                        if (isChecked) selected.add(key);
                        else selected.delete(key);
                    }
                );
                cell.appendChild(checkbox);
            });
        });

        this.finishMatrix(container, table, rowRecords.length, columnRecords.length, status);
    }

    /**
     * Lista de relaciones para tablas con más de dos claves foráneas.
     * Muestra las relaciones existentes y un formulario para añadir una nueva.
     * @param {HTMLElement} container Contenedor de la lista.
     * @param {Array<Object>} relationFields Campos FK de la entidad.
     * @param {Object<string, Array<Object>>} rowsByField Registros por campo FK.
     * @param {Array<Object>} records Relaciones existentes.
     * @param {HTMLElement} status Elemento de estado.
     * @returns {void}
     */
    renderRelationList(container, relationFields, rowsByField, records, status) {
        const entityName = this.entidad.nombreentidad;
        const describeValue = (field, record) => {
            const key = field.referenceKey || field.name;
            const value = this.normalizeRelationId(this.getRecordValue(record, field.name));
            const candidate = (rowsByField[field.name] || []).find((item) =>
                this.normalizeRelationId(this.getRecordValue(item, key)) === value
            );
            return candidate
                ? this.describeRecord(candidate, field.optionLabel, key)
                : value;
        };

        const wrapper = document.createElement('div');
        wrapper.className = 'relation-matrix-scroll';
        const table = document.createElement('table');
        table.className = 'relation-matrix';
        const head = table.createTHead().insertRow();
        relationFields.forEach((field) => {
            const th = document.createElement('th');
            th.scope = 'col';
            th.textContent = field.label;
            head.appendChild(th);
        });
        const actionsHeader = document.createElement('th');
        actionsHeader.scope = 'col';
        actionsHeader.textContent = this.getRelationLabel('actions', 'Acciones');
        head.appendChild(actionsHeader);

        const body = table.createTBody();
        records.forEach((record) => {
            const row = body.insertRow();
            relationFields.forEach((field) => {
                row.insertCell().textContent = describeValue(field, record);
            });
            const actionsCell = row.insertCell();
            const remove = document.createElement('button');
            remove.type = 'button';
            remove.className = 'toolbar-button row-action';
            remove.title = this.getRelationLabel('delete_relation', 'Eliminar relación');
            remove.textContent = '×';
            remove.addEventListener('click', async () => {
                const request = {};
                relationFields.forEach((field) => {
                    request[field.name] = this.normalizeRelationId(this.getRecordValue(record, field.name));
                });
                remove.disabled = true;
                status.classList.remove('is-error');
                status.textContent = this.getRelationLabel('saving', 'Guardando...');
                try {
                    const response = await this.submitRelationChange(entityName, 'DELETE', request);
                    if (!response.ok) throw new Error(response.code || 'No se pudo eliminar la relación.');
                    await this.SEARCH(true);
                } catch (error) {
                    status.textContent = `${this.getRelationLabel('save_error', 'No se pudo guardar')}: ${error.message}`;
                    status.classList.add('is-error');
                    remove.disabled = false;
                }
            });
            actionsCell.appendChild(remove);
        });

        if (records.length === 0) {
            const empty = body.insertRow();
            const cell = empty.insertCell();
            cell.colSpan = relationFields.length + 1;
            cell.textContent = this.getRelationLabel('empty_relations', 'No hay relaciones registradas.');
        }

        wrapper.appendChild(table);
        container.appendChild(wrapper);

        const form = document.createElement('form');
        form.className = 'relation-add-form formulario';
        relationFields.forEach((field) => {
            const label = document.createElement('label');
            label.textContent = field.label;
            label.htmlFor = `relation_add_${field.name}`;
            const selectElem = document.createElement('select');
            selectElem.id = `relation_add_${field.name}`;
            selectElem.name = field.name;
            const emptyOption = document.createElement('option');
            emptyOption.value = '';
            emptyOption.textContent = '-- Seleccionar --';
            selectElem.appendChild(emptyOption);
            const key = field.referenceKey || field.name;
            (rowsByField[field.name] || []).forEach((item) => {
                const option = document.createElement('option');
                option.value = this.normalizeRelationId(this.getRecordValue(item, key));
                option.textContent = this.describeRecord(item, field.optionLabel, key);
                selectElem.appendChild(option);
            });
            form.append(label, selectElem);
        });

        const addButton = document.createElement('button');
        addButton.type = 'button';
        addButton.className = 'toolbar-button';
        addButton.textContent = this.getRelationLabel('add_relation', 'Añadir relación');
        addButton.addEventListener('click', async () => {
            const request = {};
            for (const field of relationFields) {
                const element = document.getElementById(`relation_add_${field.name}`);
                const value = element ? element.value.trim() : '';
                if (!value) {
                    status.textContent = this.getRelationLabel('select_all_fields',
                        'Selecciona todos los campos de la relación.');
                    status.classList.add('is-error');
                    return;
                }
                request[field.name] = value;
            }
            addButton.disabled = true;
            status.classList.remove('is-error');
            status.textContent = this.getRelationLabel('saving', 'Guardando...');
            try {
                const response = await this.submitRelationChange(entityName, 'ADD', request);
                if (!response.ok) throw new Error(response.code || 'No se pudo crear la relación.');
                await this.SEARCH(true);
            } catch (error) {
                status.textContent = `${this.getRelationLabel('save_error', 'No se pudo guardar')}: ${error.message}`;
                status.classList.add('is-error');
                addButton.disabled = false;
            }
        });
        form.appendChild(addButton);
        container.appendChild(form);

        status.textContent = this.getRelationLabel('matrix_ready',
            'Selecciona las casillas para modificar las asignaciones.');
        container.appendChild(status);
    }

    /**
     * Builds a stable key for a pair of related IDs.
     * @param {*} firstId First related ID.
     * @param {*} secondId Second related ID.
     * @returns {string} Collision-resistant pair key.
     */
    relationKey(firstId, secondId) {
        // The separator keeps pairs such as ("12", "3") distinct from ("1", "23").
        return `${this.normalizeRelationId(firstId)}\u0000${this.normalizeRelationId(secondId)}`;
    }

    /**
     * Normalizes an ID so numeric and string IDs compare consistently.
     * @param {*} value ID value to normalize.
     * @returns {string} Trimmed ID, or an empty string for unusable values.
     */
    normalizeRelationId(value) {
        if (value === undefined || value === null || typeof value === 'object') return '';
        return String(value).trim();
    }

    /**
     * Flattens nested backend values into form-friendly scalar values.
     * @param {Object|Array<*>} row Backend record to normalize.
     * @returns {Object|Array<*>} Record with nested values converted to strings.
     */
    normalizeRowData(row) {
        // El backend puede devolver objetos anidados (por ejemplo una FK); se
        // convierten a un valor simple para formularios y tablas.
        if (!row || typeof row !== 'object') return row;
        const clean = Array.isArray(row) ? [] : {};

        for (const [key, value] of Object.entries(row)) {
            // Values that are already usable should not be changed.
            if (value === null || value === undefined || typeof value !== 'object' || value instanceof File) {
                clean[key] = value;
                continue;
            }

            // Turn arrays into comma-separated text instead of "[object Object]".
            if (Array.isArray(value)) {
                clean[key] = value.map((item) => {
                    if (typeof item === 'object' && item !== null) {
                        return item[key] || item.id || Object.values(item).find(v => typeof v !== 'object') || '';
                    }
                    return String(item);
                }).filter(Boolean).join(',');
                continue;
            }

            // First, look for the exact field name inside the nested object.
            if (value[key] !== undefined && value[key] !== null) {
                clean[key] = String(value[key]);
                continue;
            }

            // If not found, try common names used for identifiers by different APIs found on postman.
            const idKeyCandidates = ['id', 'code', 'pk', 'key', 'value'];
            const foundIdKey = idKeyCandidates.find(k => value[k] !== undefined && value[k] !== null);
            if (foundIdKey) {
                clean[key] = String(value[foundIdKey]);
                continue;
            }

            // Also support other conventional identifier names such as "id_rol" or "rol_id".
            const regexKey = Object.keys(value).find(k => 
                /^id_/i.test(k) || /_id$/i.test(k) || /_key$/i.test(k) || /_code$/i.test(k) // E.g., "id_rol", "rol_id", "rol_key", "rol_code"
            );
            if (regexKey && value[regexKey] !== undefined && value[regexKey] !== null) {
                clean[key] = String(value[regexKey]);
                continue;
            }

            // If there is no ID, use the first simple value, such as a display name.
            const firstPrimitive = Object.values(value).find(v => 
                v !== null && v !== undefined && typeof v !== 'object' && String(v).trim() !== ''
            );
            if (firstPrimitive !== undefined) {
                clean[key] = String(firstPrimitive);
                continue;
            }

            // Sin valor usable: mejor cadena vacía que "[object Object]".
            clean[key] = '';
        }

        return clean;
    }

    /**
     * Finds a field in a record, including nested values and differently formatted keys.
     * @param {Object} record Record to search.
     * @param {string} fieldName Requested field name.
     * @returns {*} Matching field value, or undefined when it is absent.
     */
    getRecordValue(record, fieldName) {
        // Los nombres pueden variar (id_rol / idRol): se comparan sin guiones ni
        // mayúsculas para que ambos formatos se reconozcan.
        if (!record || typeof record !== 'object') return undefined;
        // Ignore underscores and punctuation so "id_rol" can also match "idRol".
        const normalizedFieldName = fieldName.toLowerCase().replace(/[^a-z0-9]/g, '');
        const matchingField = Object.keys(record).find((key) =>
            key.toLowerCase().replace(/[^a-z0-9]/g, '') === normalizedFieldName
        );
        if (matchingField !== undefined) {
            const value = record[matchingField];
            if (value === null || typeof value !== 'object') {
                return value;
            } else {
                const nestedValue = this.getRecordValue(value, fieldName);
                if (nestedValue !== undefined) return nestedValue;
            }
        }

        for (const [key, value] of Object.entries(record)) {
            if (key === matchingField) continue;
            if (value && typeof value === 'object') {
                const nestedValue = this.getRecordValue(value, fieldName);
                if (nestedValue !== undefined) return nestedValue;
            }
        }
        return undefined;
    }

    /**
     * Renders the functionality-by-action matrix and persists checkbox changes.
     * @param {HTMLElement} container Matrix host element.
     * @param {Array<Object>} functionalities Functionality records.
     * @param {Array<Object>} actions Action records.
     * @param {Array<Object>} records Existing functionality-action assignments.
     * @param {HTMLElement} status Element displaying operation status.
     * @returns {void}
     */
    renderFunctionalityActionMatrix(container, functionalities, actions, records, status, campos) {
        const idFilas = campos.campoFilas.name;
        const idColumnas = campos.campoColumnas.name;
        const etiquetaFilas = campos.campoFilas.optionLabel;
        const etiquetaColumnas = campos.campoColumnas.optionLabel;
        const selected = new Set(records
            .map((record) => {
                const functionalityId = this.normalizeRelationId(
                    this.getRecordValue(record, idFilas)
                );
                const actionId = this.normalizeRelationId(
                    this.getRecordValue(record, idColumnas)
                );
                return functionalityId && actionId
                    ? this.relationKey(functionalityId, actionId)
                    : null;
            })
            .filter((key) => key !== null));
        const table = document.createElement('table');
        table.className = 'relation-matrix';
        const head = table.createTHead().insertRow();
        const corner = document.createElement('th');
        corner.scope = 'col';
        corner.textContent = this.getRelationLabel('functionality', 'Funcionalidad');
        head.appendChild(corner);

        actions.forEach((action) => {
            const th = document.createElement('th');
            th.scope = 'col';
            th.textContent = this.describeRecord(action, etiquetaColumnas, idColumnas);
            head.appendChild(th);
        });

        const body = table.createTBody();
        functionalities.forEach((functionality) => {
            const row = body.insertRow();
            const heading = document.createElement('th');
            heading.scope = 'row';
            heading.className = 'relation-matrix-row-heading';
            heading.textContent = this.describeRecord(functionality, etiquetaFilas, idFilas);
            row.appendChild(heading);

            actions.forEach((action) => {
                const cell = row.insertCell();
                const functionalityId = this.normalizeRelationId(
                    this.getRecordValue(functionality, idFilas)
                );
                const actionId = this.normalizeRelationId(this.getRecordValue(action, idColumnas));
                const selectedBefore = selected.has(this.relationKey(
                    functionalityId,
                    actionId
                ));
                const checkbox = this.createAssignmentCheckbox(
                    selectedBefore,
                    this.getRelationLabel('assign_action', 'Asignar acción'),
                    status,
                    async (isChecked) => {
                        const request = {
                            [idFilas]: functionalityId,
                            [idColumnas]: actionId
                        };
                        const response = await this.submitRelationChange(
                            this.entidad.nombreentidad,
                            isChecked ? 'ADD' : 'DELETE',
                            request
                        );
                        if (!response.ok) {
                            throw new Error(response.code || 'No se pudo guardar la relación.');
                        }
                        const key = this.relationKey(request[idFilas], request[idColumnas]);
                        if (isChecked) selected.add(key);
                        else selected.delete(key);
                    }
                );
                cell.appendChild(checkbox);
            });
        });

        this.finishMatrix(container, table, functionalities.length, actions.length, status);
    }

    /**
     * Renders the role-by-function/action matrix and persists assignment changes.
     * @param {HTMLElement} container Matrix host element.
     * @param {Array<Object>} roles Role records.
     * @param {Array<Object>} pairs Functionality-action pairs.
     * @param {Array<Object>} records Existing role assignments.
     * @param {HTMLElement} status Element displaying operation status.
     * @returns {void}
     */
    renderRoleAssignmentMatrix(container, roles, pairs, records, status, campos) {
        const idFilas = campos.campoFilas.name;
        const idColumnas = campos.campoColumnas.name;
        const idRol = campos.campoRol.name;
        const etiquetaFilas = campos.campoFilas.optionLabel;
        const etiquetaColumnas = campos.campoColumnas.optionLabel;
        const etiquetaRol = campos.campoRol.optionLabel;
        const selected = new Set(records
            .map((record) => {
                const roleId = this.normalizeRelationId(this.getRecordValue(record, idRol));
                const functionalityId = this.normalizeRelationId(
                    this.getRecordValue(record, idFilas)
                );
                const actionId = this.normalizeRelationId(this.getRecordValue(record, idColumnas));
                return roleId && functionalityId && actionId
                    ? `${roleId}\u0000${this.relationKey(functionalityId, actionId)}`
                    : null;
            })
            .filter((key) => key !== null));
        const table = document.createElement('table');
        table.className = 'relation-matrix';
        const head = table.createTHead().insertRow();
        const corner = document.createElement('th');
        corner.scope = 'col';
        corner.textContent = this.getRelationLabel('role', 'Rol');
        head.appendChild(corner);

        pairs.forEach(({ functionality, action }) => {
            const th = document.createElement('th');
            th.scope = 'col';
            th.textContent = `${this.describeRecord(functionality, etiquetaFilas, idFilas)} / ${this.describeRecord(action, etiquetaColumnas, idColumnas)}`;
            head.appendChild(th);
        });

        const body = table.createTBody();
        roles.forEach((role) => {
            const row = body.insertRow();
            const heading = document.createElement('th');
            heading.scope = 'row';
            heading.className = 'relation-matrix-row-heading';
            heading.textContent = this.describeRecord(role, etiquetaRol, idRol);
            row.appendChild(heading);

            pairs.forEach(({ functionality, action }) => {
                const cell = row.insertCell();
                const roleId = this.normalizeRelationId(this.getRecordValue(role, idRol));
                const functionalityId = this.normalizeRelationId(
                    this.getRecordValue(functionality, idFilas)
                );
                const actionId = this.normalizeRelationId(this.getRecordValue(action, idColumnas));
                const selectedBefore = selected.has(
                    `${this.normalizeRelationId(roleId)}\u0000${this.relationKey(functionalityId, actionId)}`
                );
                const checkbox = this.createAssignmentCheckbox(
                    selectedBefore,
                    this.getRelationLabel('assign_relation', 'Asignar relación'),
                    status,
                    async (isChecked) => {
                        const request = {
                            [idFilas]: functionalityId,
                            [idColumnas]: actionId,
                            [idRol]: roleId
                        };
                        const response = await this.submitRelationChange(
                            this.entidad.nombreentidad,
                            isChecked ? 'ADD' : 'DELETE',
                            request
                        );
                        if (!response.ok) {
                            throw new Error(response.code || 'No se pudo guardar la relación.');
                        }
                        const key = `${this.normalizeRelationId(request[idRol])}\u0000${this.relationKey(
                            request[idFilas],
                            request[idColumnas]
                        )}`;
                        // Keep the in-memory data in sync so later redraws show the saved choice.
                        const relationIndex = records.findIndex((record) =>
                            `${this.normalizeRelationId(this.getRecordValue(record, idRol))}\u0000${this.relationKey(
                                this.getRecordValue(record, idFilas),
                                this.getRecordValue(record, idColumnas)
                            )}` === key
                        );
                        if (isChecked) {
                            selected.add(key);
                            if (relationIndex === -1) records.push({ ...request });
                        } else {
                            selected.delete(key);
                            if (relationIndex !== -1) records.splice(relationIndex, 1);
                        }
                    }
                );
                cell.appendChild(checkbox);
            });
        });

        this.finishMatrix(container, table, roles.length, pairs.length, status);
    }

    /**
     * Builds the role selector and its function/action assignment matrix.
     * @param {HTMLElement} container Selector and matrix host element.
     * @param {Array<Object>} roles Role records.
     * @param {Array<Object>} pairs Functionality-action pairs.
     * @param {Array<Object>} records Existing role assignments.
     * @param {HTMLElement} status Element displaying operation status.
     * @returns {void}
     */
    renderRoleAssignmentSelector(container, roles, pairs, records, status, campos) {
        const idFilas = campos.campoFilas.name;
        const etiquetaFilas = campos.campoFilas.optionLabel;
        const functionalities = [];
        const actionsByFunctionality = new Map();
        pairs.forEach(({ functionality, action }) => {
            const functionalityId = this.normalizeRelationId(
                this.getRecordValue(functionality, idFilas)
            );
            if (!actionsByFunctionality.has(functionalityId)) {
                functionalities.push(functionality);
                actionsByFunctionality.set(functionalityId, []);
            }
            actionsByFunctionality.get(functionalityId).push(action);
        });

        if (functionalities.length === 0) {
            this.renderRoleAssignmentMatrix(container, roles, [], records, status, campos);
            return;
        }

        const selectorGroup = document.createElement('div');
        selectorGroup.className = 'relation-combination-selector';

        const label = document.createElement('label');
        label.htmlFor = 'relation-combination-select';
        label.textContent = this.getRelationLabel(
            'select_combination',
            'Selecciona una funcionalidad:'
        );
        selectorGroup.appendChild(label);

        const selector = document.createElement('select');
        selector.id = 'relation-combination-select';
        selector.setAttribute('aria-label', label.textContent);
        functionalities.forEach((functionality, index) => {
            const option = document.createElement('option');
            option.value = String(index);
            option.textContent = this.describeRecord(
                functionality,
                etiquetaFilas,
                idFilas
            );
            selector.appendChild(option);
        });
        selectorGroup.appendChild(selector);

        const matrixContainer = document.createElement('div');
        matrixContainer.className = 'relation-assignment-table';
        container.appendChild(selectorGroup);
        container.appendChild(matrixContainer);

        const renderSelectedCombination = () => {
            const selectedFunctionality = functionalities[Number(selector.value)];
            matrixContainer.replaceChildren();
            if (!selectedFunctionality) {
                return;
            }
            const functionalityId = this.normalizeRelationId(
                this.getRecordValue(selectedFunctionality, idFilas)
            );
            const selectedPairs = (actionsByFunctionality.get(functionalityId) || [])
                .map((action) => ({ functionality: selectedFunctionality, action }));
            this.renderRoleAssignmentMatrix(matrixContainer, roles, selectedPairs, records, status, campos);
        };

        selector.addEventListener('change', renderSelectedCombination);
        selector.value = '0';
        renderSelectedCombination();
    }

    /**
     * Produces a display label for a record, falling back to its ID.
     * @param {Object} record Record to describe.
     * @param {string} labelField Preferred display field.
     * @param {string} idField Fallback identifier field.
     * @returns {string} Human-readable record description.
     */
    describeRecord(record, labelField, idField) {
        const id = idField ? this.getRecordValue(record, idField) : undefined;
        const label = labelField ? this.getRecordValue(record, labelField) : undefined;
        return label ? `${label} (${id ?? ''})` : String(id ?? '');
    }

    /**
     * Creates an assignment checkbox and reports changes through a callback.
     * @param {boolean} checked Whether the assignment is currently selected.
     * @param {string} label Accessible checkbox label.
     * @param {HTMLElement} status Element for displaying operation status.
     * @param {Function} onChange Sync or async assignment-change handler.
     * @returns {HTMLInputElement} Configured assignment checkbox.
     */
    createAssignmentCheckbox(checked, label, status, onChange) {
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = checked;
        checkbox.setAttribute('aria-label', label);
        checkbox.addEventListener('change', async () => {
            const desiredValue = checkbox.checked;
            checkbox.disabled = true;
            status.textContent = this.getRelationLabel('saving', 'Guardando...');
            status.classList.remove('is-error');

            try {
                await onChange(desiredValue);
                status.textContent = this.getRelationLabel('saved', 'Cambios guardados.');
            } catch (error) {
                checkbox.checked = !desiredValue;
                status.textContent = `${this.getRelationLabel('save_error', 'No se pudo guardar')}: ${error.message}`;
                status.classList.add('is-error');
            } finally {
                checkbox.disabled = false;
            }
        });
        return checkbox;
    }

    /**
     * Sends an ADD or DELETE request for one relation.
     * @param {string} entityName Entity/controller name.
     * @param {string} action Backend action to perform.
     * @param {Object} fields Relation fields to submit.
     * @returns {Promise<Object>} Backend response.
     */
    submitRelationChange(entityName, action, fields) {
        return this.entidad.peticionBackGeneral('', entityName, action, fields);
    }

    /**
     * Wraps the matrix in a scrollable container and displays its status.
     * @param {HTMLElement} container Matrix host element.
     * @param {HTMLTableElement} table Matrix table.
     * @param {number} rowCount Number of data rows.
     * @param {number} columnCount Number of data columns.
     * @param {HTMLElement} status Element displaying matrix status.
     * @returns {void}
     */
    finishMatrix(container, table, rowCount, columnCount, status) {
        const wrapper = document.createElement('div');
        wrapper.className = 'relation-matrix-scroll';
        wrapper.appendChild(table);
        container.appendChild(wrapper);

        if (rowCount === 0 || columnCount === 0) {
            status.textContent = this.getRelationLabel(
                'empty_matrix',
                'No hay funcionalidades, acciones o roles para construir la matriz.'
            );
            status.classList.add('is-error');
        } else {
            status.textContent = this.getRelationLabel(
                'matrix_ready',
                'Selecciona las casillas para modificar las asignaciones.'
            );
        }
        container.appendChild(status);
    }

    /**
     * Creates per-field validation methods from the entity's configured rules.
     * @returns {void}
     */
    generateValidationMethods() {
        ['ADD', 'EDIT', 'SEARCH'].forEach((action) => {
            (this.entidad.fields || []).forEach((field) => {
                const methodName = `${action}_${field.name}_validation`;
                const rules = field.rules ? field.rules[action] : null;
                const errorCode = (rule) => (rules && rules.ruleErrors && rules.ruleErrors[rule]) || null;

                // Orden de comprobación: obligatorio/FK -> tamaño -> formato ->
                // fichero -> validación personalizada de la entidad.
                this.entidad[methodName] = () => {
                    const input = document.getElementById(field.name);
                    
                    if (!input) {
                        return true;
                    }
                    
                    // A foreign key on ADD must match an option that was actually loaded.
                    if (field.isFK && action === 'ADD') {
                        const select = document.getElementById(field.name);
                        const value = select && select.value;
                        const isExistingOption = select && select.tagName === 'SELECT' &&
                            Array.from(select.options).some((option) =>
                            option.value !== '' && option.value === value
                        );
                        if (!isExistingOption) {
                            return this.showValidationError(field.name, 'required');
                        }
                    }
                    
                    if (action === 'SEARCH') {
                        if (!input.value) {
                            this.entidad.dom.mostrar_exito_campo(field.name);
                            return true;
                        }
                    }    
                    
                    if (!rules) return true;

                    if (action === 'SEARCH') {
                        const input = document.getElementById(field.name);
                        if (!input || !input.value) {
                            this.entidad.dom.mostrar_exito_campo(field.name);
                            return true;
                        }
                    }

                    // Check minimum and maximum lengths (and numeric lower bounds).
                    if (rules.min_size !== undefined && rules.min_size !== null) {
                        const input = document.getElementById(field.name);
                        const value = input ? input.value : '';
                        const validation = this.entidad.validations.min_size(field.name, rules.min_size);
                        let failed = typeof validation === 'boolean'
                            ? !validation
                            : String(value).length < rules.min_size;

                        if (!failed && value !== '' && value !== null && !isNaN(value) &&
                            Number(value) < rules.min_size) {
                            failed = true;
                        }
                        if (failed) {
                            return this.showValidationError(field.name, 'min_size', errorCode('min_size'));
                        }
                    }

                    if (rules.max_size !== undefined && rules.max_size !== null) {
                        const input = document.getElementById(field.name);
                        const validation = this.entidad.validations.max_size(field.name, rules.max_size);
                        const failed = typeof validation === 'boolean'
                            ? !validation
                            : String(input ? input.value : '').length > rules.max_size;
                        if (failed) return this.showValidationError(field.name, 'max_size', errorCode('max_size'));
                    }

                    if (rules.format !== undefined && rules.format !== null &&
                        !this.entidad.validations.format(field.name, rules.format)) {
                        return this.showValidationError(field.name, 'format', errorCode('format'));
                    }

                    // Browsers expose a file input differently from a normal text input.
                    if (field.type === 'file') {
                        const hasFile = this.entidad.validations.exist_file(field.name);
                        if (rules.exist_file && !hasFile) {
                            return this.showValidationError(field.name, 'exist_file', errorCode('exist_file'));
                        }
                        if (!hasFile) {
                            this.entidad.dom.mostrar_exito_campo(field.name);
                            return true;
                        }
                    
                        const inputElem = document.getElementById(field.name);
                        const uploadedFile = inputElem && inputElem.files && inputElem.files[0];
                    
                        if (uploadedFile) {
                            // El tipo se valida con los MIME declarados en la estructura;
                            // el nombre se comprueba con format_name_file.
                            const isMimeValid = !uploadedFile.type || !rules.type_file ||
                                rules.type_file.includes(uploadedFile.type);
                    
                            if (!isMimeValid) {
                                return this.showValidationError(field.name, 'type_file', errorCode('type_file'));
                            }
                    
                            if (rules.max_size_file && uploadedFile.size > rules.max_size_file) {
                                return this.showValidationError(field.name, 'max_size_file', errorCode('max_size_file'));
                            }
                    
                            if (rules.format_name_file && !this.entidad.validations.format_name_file(field.name, rules.format_name_file)) {
                                return this.showValidationError(field.name, 'format_name_file', errorCode('format_name_file'));
                            }
                        }
                    
                        this.entidad.dom.mostrar_exito_campo(field.name);
                        return true;
                    }
                    // Validación personalizada SOLO si la estructura lo indica con la flag
                    // 'personalized'. La flag puede ser:
                    //   - true -> se busca por convención en la clase de la entidad:
                    //     personalized_<campo> (alias: specialized_<campo>)
                    //   - un string -> EXACTAMENTE ese método de la clase, tal
                    //     como lo especifica la estructura (sin alias)
                    // Si el método devuelve false se usa el código declarado en la estructura.
                    // Se aplica en TODAS las acciones, SEARCH incluida (el método decide
                    // si un valor vacío es válido en búsqueda).
                    const personalizedFlag = rules ? rules.personalized : null;
                    const customFnName = personalizedFlag
                        ? EntityHelper.resolverPersonalized(this.entidad, field.name, personalizedFlag)
                        : null;

                    if (personalizedFlag && !customFnName) {
                        const valorFlag = Array.isArray(personalizedFlag) ? personalizedFlag[0] : personalizedFlag;
                        const esperado = typeof valorFlag === 'string'
                            ? `el método "${valorFlag}" que especifica la estructura`
                            : `personalized_${field.name}() (o specialized_${field.name}())`;
                        console.warn(`[personalized] ${this.entidad.nombreentidad || ''}.${field.name}: ` +
                            `la estructura declara 'personalized' pero la clase no define ${esperado}. Se omite.`);
                    }

                    if (customFnName) {
                        const resultado = this.entidad[customFnName]();
                    
                        // Si devuelve algo distinto de true (un string de error o false)
                        if (resultado !== true) {
                            // Si devolvió un string, ese código de error; si devolvió false, el indicado en la estructura
                            const codigoError = (typeof resultado === 'string') 
                                ? resultado 
                                : (errorCode('personalized') || `${field.name}_personalized_ko`);
                    
                            this.entidad.dom.mostrar_error_campo(field.name, codigoError);
                            return codigoError; // Devuelve el código de error exigido por la especificación
                        }
                    }

                    this.entidad.dom.mostrar_exito_campo(field.name);
                    return true;
                };
            });
        });
    }

    /**
     * Resuelve el método de validación personalizada de un campo EXACTAMENTE
     * como lo especifica la estructura (especificación ET3):
     *   - Si la estructura indica un nombre (string), se busca ESE nombre
     *     tal cual en la clase: sin alias de prefijo ni convenciones extra.
     *     P. ej. `personalized: ['personalized_dni']` exige un método
     *     `personalized_dni()` definido dentro de la clase.
     *   - Si la estructura pone `true` (`personalized: [true, codigo]`), se
     *     busca por convención `personalized_<campo>()` y, como alias,
     *     `specialized_<campo>()`.
     * Ojo: el método debe definirse dentro de la clase de la entidad; una
     * asignación suelta fuera de ella (`personalized_dni = function() {...}`)
     * crea un global y esta búsqueda no lo encuentra.
     * @param {Object} entidad Instancia de la entidad.
     * @param {string} fieldName Nombre del campo.
     * @param {*} personalizedFlag Valor de la regla `personalized` ya mapeada
     *   por General_Entity_Class (true o string); se acepta también el array
     *   oficial `[valor, codigoError]` sin mapear.
     * @returns {string|null} Nombre del método encontrado o null si no hay ninguno.
     */
    static resolverPersonalized(entidad, fieldName, personalizedFlag) {
        if (!entidad || !personalizedFlag) return null;
        const flagValor = Array.isArray(personalizedFlag) ? personalizedFlag[0] : personalizedFlag;
        if (!flagValor) return null;

        if (typeof flagValor === 'string') {
            // Exactamente el nombre que especifica la estructura.
            return typeof entidad[flagValor] === 'function' ? flagValor : null;
        }
        if (flagValor === true) {
            const porConvencion = [`personalized_${fieldName}`, `specialized_${fieldName}`];
            return porConvencion.find((nombre) => typeof entidad[nombre] === 'function') || null;
        }
        return null;
    }

    /**
     * Converts a failed rule into its standard error code and displays it.
     * @param {string} fieldName Field that failed validation.
     * @param {string} ruleName Validation rule that failed.
     * @returns {string} Generated validation error code.
     */
    showValidationError(fieldName, ruleName, customCode = null) {
        const errorId = customCode || `${fieldName}_${ruleName}_ko`;
        this.entidad.dom.mostrar_error_campo(fieldName, errorId);
        return errorId;
    }

    /**
     * Sincroniza el espejo oculto de un grupo radio/checkbox y lanza su validación.
     * @param {string} nombre Nombre del campo.
     * @param {string} [accion] Acción activa del formulario (ADD, EDIT, SEARCH).
     * @returns {void}
     */
    sincronizarGrupoCampo(nombre, accion) {
        const espejo = document.getElementById(nombre);
        if (!espejo) return;
        const marcados = Array.from(document.querySelectorAll(`[data-grupo="${nombre}"]:checked`));
        espejo.value = marcados.map((m) => m.value).join(',');
        if (accion) {
            const validacion = this.entidad[`${accion}_${nombre}_validation`];
            if (typeof validacion === 'function') validacion();
        }
    }

    /**
     * Marca los grupos radio/checkbox a partir del valor del espejo oculto
     * (útil al rellenar formularios EDIT, DELETE y SHOWCURRENT).
     * @returns {void}
     */
    sincronizarGruposFormulario() {
        (this.entidad.fields || []).forEach((field) => {
            if (field.type !== 'radio' && field.type !== 'checkbox') return;
            const espejo = document.getElementById(field.name);
            if (!espejo) return;
            const valores = String(espejo.value === null || espejo.value === undefined ? '' : espejo.value)
                .split(',')
                .filter((valor) => valor !== '');
            document.querySelectorAll(`[data-grupo="${field.name}"]`).forEach((input) => {
                input.checked = valores.includes(input.value);
            });
        });
    }

    /**
     * Deshabilita los grupos radio/checkbox en formularios de solo lectura.
     * @returns {void}
     */
    bloquearGruposFormulario() {
        document.querySelectorAll('[data-grupo]').forEach((input) => {
            input.disabled = true;
        });
    }

    /**
     * Creates a submit-validation handler for each supported form action.
     * @returns {void}
     */
    generateSubmitHandlers() {
        ['ADD', 'EDIT', 'SEARCH'].forEach((action) => {
            const submitName = `${action}_submit_${this.entidad.nombreentidad}`;
            this.entidad[submitName] = () => {
                const results = {};
                (this.entidad.fields || []).forEach((field) => {
                    const validationName = `${action}_${field.name}_validation`;
                    if (typeof this.entidad[validationName] === 'function') {
                        results[field.name] = this.entidad[validationName]();
                    }
                });
                return Object.values(results).every((result) => result === true);
            };
        });
    }

    /**
     * Assigns a synthetic file to an input for validation tests.
     * @param {HTMLInputElement} input File input to populate.
     * @param {string|null} fileName File name to use, or null to clear the input.
     * @returns {void}
     * @throws {Error} If the browser does not support file simulation.
     */
    setTestFile(input, fileName) {
        if (!fileName) {
            input.files = new DataTransfer().files;
            return;
        }

        if (typeof File !== 'function' || typeof DataTransfer !== 'function') {
            throw new Error('Este navegador no permite simular archivos para los tests.');
        }

        // Un input file no admite asignar un nombre directamente: se usa DataTransfer.
        const extension = String(fileName).split('.').pop().toLowerCase();
        // The tests only need a predictable MIME type; the file contents are dummy data.
        const mimeType = ['jpg', 'jpeg'].includes(extension) ? 'image/jpeg' : 'application/octet-stream';
        const file = new File(['test file'], String(fileName), { type: mimeType });
        const transfer = new DataTransfer();
        transfer.items.add(file);
        input.files = transfer.files;
    }

    /**
     * Resolves a test label from translations, with a fallback.
     * @param {string} key Translation key or test key suffix.
     * @param {string} fallback Default label.
     * @returns {string} Translated or fallback label.
     */
    getTestLabel(key, fallback) {
        const translationKey = key.startsWith('test_') ? key : `test_${key}`;
        return window.traduccion && window.traduccion[translationKey]
            ? window.traduccion[translationKey]
            : fallback;
    }

    /**
     * Generates form markup from the entity's fields for the requested action.
     * @param {string} [accion='ADD'] Form action that determines field controls.
     * @returns {string} Generated form HTML.
     */
    manual_form_creation(accion = 'ADD') {
        let html = `<form id="form_iu" action="" method="POST" enctype="multipart/form-data" class="formulario">\n`;
    
        (this.entidad.fields || []).forEach((f) => {
            // Un campo con contrapartida `nuevo_<campo>` se muestra como vista
            // previa + input de subida, no como texto editable.
            const hasReplacementUpload = f.type !== 'file' &&
                (this.entidad.fields || []).some((field) =>
                    field.type === 'file' && field.name === `nuevo_${f.name}`);
            if (hasReplacementUpload) {
                if (accion === 'EDIT') {
                    html += `  <input type="hidden" id="${f.name}" name="${f.name}">\n`;
                }
                if (['EDIT', 'DELETE', 'SHOWCURRENT'].includes(accion)) {
                    html += `  <div id="preview_${f.name}" class="form-photo-preview" aria-label="${this.escapeHtml(f.label)}"></div>\n`;
                }
                return;
            }

            // A file cannot be searched by typing its contents, and is not editable in read-only views.
            if (f.type === 'file' && ['SEARCH', 'DELETE', 'SHOWCURRENT'].includes(accion)) return;
    
            html += `  <label class="label_${f.name}">${f.label}</label>\n`;
    
            const esClaveEspecial = (f.isPK || f.isFK || f.name === this.entidad.fields[0]?.name);
            const esVistaSoloLectura = ['DELETE', 'SHOWCURRENT'].includes(accion);
            const debeSerReadonly = esVistaSoloLectura ||
                (accion === 'EDIT' && (esClaveEspecial || hasReplacementUpload));
            const readonlyAttr = debeSerReadonly ? ' readonly class="campo-solo-lectura"' : '';
    
            // Para una PK numérica se sugiere el siguiente id libre usando las
            // filas ya cargadas (el backend puede recalcularlo si hay concurrencia).
            if (accion === 'ADD' && f.isPK && f.name.startsWith('id_')) {
                let siguienteId = 1;
                if (this.entidad.datos && Array.isArray(this.entidad.datos) && this.entidad.datos.length > 0) {
                    const maxId = Math.max(...this.entidad.datos.map(row => Number(row[f.name]) || 0));
                    siguienteId = (isNaN(maxId) || maxId < 1) ? 1 : maxId + 1;
                }
                html += `  <input type="text" id="${f.name}" name="${f.name}" value="${siguienteId}" readonly class="campo-solo-lectura">\n`;
            }
            else if (f.type === 'select' && debeSerReadonly) {
                html += `  <input type="text" id="${f.name}" name="${f.name}"${readonlyAttr}>\n`;
            } else if (f.type === 'select') {
                const multipleAttr = f.multiple ? ' multiple' : '';
                const sizeAttr = f.visibleSize ? ` size="${f.visibleSize}"` : '';
                html += `  <select id="${f.name}" name="${f.name}"${multipleAttr}${sizeAttr}>\n`;
                html += `    <option value="">-- Seleccionar --</option>\n`;
                if (f.options && Array.isArray(f.options)) {
                    f.options.forEach(opt => {
                        const val = (typeof opt === 'object') ? opt.value : opt;
                        const lbl = (typeof opt === 'object') ? opt.label : opt;
                        const selected = accion === 'ADD' && f.defaultValue !== undefined &&
                            String(val) === String(f.defaultValue) ? ' selected' : '';
                        html += `    <option value="${val}"${selected}>${lbl}</option>\n`;
                    });
                }
                html += `  </select>\n`;
            } else if (f.type === 'file') {
                const multipleAttr = f.multiple ? ' multiple' : '';
                html += `  <input type="file" id="${f.name}" name="${f.name}"${multipleAttr}>\n`;
            } else if (f.type === 'textarea') {
                const rowsAttr = f.rows ? ` rows="${f.rows}"` : '';
                const colsAttr = f.cols ? ` cols="${f.cols}"` : '';
                const defaultText = accion === 'ADD' && f.defaultValue !== undefined
                    ? this.escapeHtml(f.defaultValue)
                    : '';
                html += `  <textarea id="${f.name}" name="${f.name}"${rowsAttr}${colsAttr}${readonlyAttr}>${defaultText}</textarea>\n`;
            } else if (f.type === 'radio' || f.type === 'checkbox') {
                // Grupo de opciones (simple o multiple). El motor sigue leyendo
                // el campo espejo oculto con id = nombre del campo.
                const opciones = Array.isArray(f.options) && f.options.length > 0 ? f.options : [''];
                const esMultiple = f.type === 'checkbox' && f.multiple === true;
                const valorInicial = accion === 'ADD' && f.defaultValue !== undefined
                    ? String(f.defaultValue) : '';
                const nombreHtml = esMultiple ? `${f.name}[]` : f.name;
                html += `  <input type="hidden" id="${f.name}" value="${this.escapeHtml(valorInicial)}">\n`;
                html += `  <span class="grupo-opciones grupo-${f.type}" data-grupo-opciones="${f.name}">\n`;
                opciones.forEach((opt) => {
                    const val = (typeof opt === 'object') ? opt.value : opt;
                    const lbl = (typeof opt === 'object') ? opt.label : opt;
                    const marcado = valorInicial !== '' && String(val) === valorInicial ? ' checked' : '';
                    const valor = String(val);
                    html += `    <label><input type="${f.type}" name="${nombreHtml}"` +
                        ` value="${this.escapeHtml(valor)}" data-grupo="${f.name}"${marcado}` +
                        ` onchange="entidad.helper.sincronizarGrupoCampo('${f.name}', '${accion}');">` +
                        ` ${this.escapeHtml(String(lbl))}</label>\n`;
                });
                html += `  </span>\n`;
            } else if (f.datePicker) {
                // Fecha: input de texto + calendario propio, para no depender del
                // formato nativo de cada navegador.
                html += `  <span class="date-picker-control">
                    <input type="text" id="${f.name}" name="${f.name}" data-date-picker="true"${readonlyAttr}>
                    ${debeSerReadonly ? '' : `<span class="date-picker-toggle" role="button" tabindex="0" aria-label="Abrir calendario" aria-expanded="false" aria-controls="calendar_${f.name}">&#128197;</span>`}
                </span>\n`;
            } else {
                const sizeAttr = f.visibleSize ? ` size="${f.visibleSize}"` : '';
                const valueAttr = accion === 'ADD' && f.defaultValue !== undefined
                    ? ` value="${this.escapeHtml(f.defaultValue)}"`
                    : '';
                html += `  <input type="${f.type || 'text'}" id="${f.name}" name="${f.name}"${readonlyAttr}${sizeAttr}${valueAttr}>\n`;
            }
    
            html += `  <span id="span_error_${f.name}"><a id="error_${f.name}"></a></span>\n`;
        });
    
        html += `</form>`;
        return html;
    }
    
    /**
     * Creates and displays the requested entity form inside the modal.
     * @param {string} action Form action used to generate the form.
     * @returns {void}
     * @throws {Error} If the form container or generated form is missing.
     */
    baseCreateForm(action) {
        // El modal es único y se reutiliza para todas las acciones; el
        // formulario anterior se reemplaza entero.
        const modal = document.getElementById('Div_IU_form');
        if (modal && modal.closest && modal.closest('form')) {
            document.body.appendChild(modal);
        }

        const container = document.getElementById('contenedor_IU_form');
        if (!container) throw new Error('No se encontró el contenedor del formulario.');

        const template = document.createElement('template');
        template.innerHTML = this.manual_form_creation(action);
        const form = template.content.querySelector('form');
        if (!form) throw new Error(`No se pudo crear el formulario para ${action}.`);
        container.replaceChildren(form);
        // Marca de propiedad: SEARCH solo consume este formulario si lo
        // creó esta misma instancia de entidad (ver SEARCH()).
        if (form.dataset) {
            form.dataset.entidad = this.entidad.nombreentidad;
            form.dataset.instancia = String(this.obtenerIdInstancia());
            form.dataset.accion = action;
        }
        this.initializeDatePickers(form);

        const title = document.getElementById('class_contenido_titulo_form');
        if (title) {
            const key = `text_contenido_titulo_form_${this.entidad.nombreentidad}_${action}`;
            title.className = key;
            title.textContent = window.traduccion && window.traduccion[key]
                ? key
                : `${this.entidad.nombreentidad} - ${action}`;
            if (typeof window.setLang === 'function') window.setLang();
        }
        this.entidad.dom.show_element('Div_IU_form', 'block');

        (this.entidad.fields || []).forEach((field) => {
            if (field.type === 'select' || field.isFK) {
                if (typeof attachSelectAutocomplete === 'function') {
                    attachSelectAutocomplete(field.name, `Buscar o escribir ${field.label || field.name}...`);
                }
            }
        });
    }

    initializeDatePickers(form) {
        // El calendario se construye al abrir el formulario y se coloca junto al
        // icono, evitando que se salga de la ventana.
        form.querySelectorAll('[data-date-picker="true"]').forEach((input) => {
            const wrapper = input.closest('.date-picker-control');
            const toggle = wrapper && wrapper.querySelector('.date-picker-toggle');
            if (!wrapper || !toggle) return;

            const calendar = document.createElement('div');
            calendar.id = `calendar_${input.id}`;
            calendar.className = 'date-picker-popup';
            calendar.hidden = true;
            calendar.setAttribute('role', 'group');
            calendar.setAttribute('aria-label', 'Selector de fecha');

            const parsedDate = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(input.value);
            const selectedDate = parsedDate
                ? new Date(Number(parsedDate[3]), Number(parsedDate[2]) - 1, Number(parsedDate[1]))
                : new Date();
            let visibleYear = selectedDate.getFullYear();
            let visibleMonth = selectedDate.getMonth();

            const renderCalendar = () => {
                calendar.replaceChildren();

                const header = document.createElement('div');
                header.className = 'date-picker-header';
                const previous = document.createElement('button');
                previous.type = 'button';
                previous.className = 'date-picker-nav';
                previous.textContent = '‹';
                previous.setAttribute('aria-label', 'Mes anterior');
                previous.addEventListener('click', () => {
                    visibleMonth -= 1;
                    if (visibleMonth < 0) {
                        visibleMonth = 11;
                        visibleYear -= 1;
                    }
                    renderCalendar();
                });

                const title = document.createElement('strong');
                title.textContent = new Intl.DateTimeFormat('es-ES', {
                    month: 'long',
                    year: 'numeric'
                }).format(new Date(visibleYear, visibleMonth, 1));

                const next = document.createElement('button');
                next.type = 'button';
                next.className = 'date-picker-nav';
                next.textContent = '›';
                next.setAttribute('aria-label', 'Mes siguiente');
                next.addEventListener('click', () => {
                    visibleMonth += 1;
                    if (visibleMonth > 11) {
                        visibleMonth = 0;
                        visibleYear += 1;
                    }
                    renderCalendar();
                });
                header.append(previous, title, next);
                calendar.appendChild(header);

                const week = document.createElement('div');
                week.className = 'date-picker-week';
                ['L', 'M', 'X', 'J', 'V', 'S', 'D'].forEach((day) => {
                    const label = document.createElement('span');
                    label.textContent = day;
                    week.appendChild(label);
                });
                calendar.appendChild(week);

                const days = document.createElement('div');
                days.className = 'date-picker-days';
                const firstDayOffset = (new Date(visibleYear, visibleMonth, 1).getDay() + 6) % 7;
                const daysInMonth = new Date(visibleYear, visibleMonth + 1, 0).getDate();
                for (let index = 0; index < firstDayOffset; index += 1) {
                    days.appendChild(document.createElement('span'));
                }

                for (let day = 1; day <= daysInMonth; day += 1) {
                    const chooseDay = document.createElement('button');
                    chooseDay.type = 'button';
                    chooseDay.className = 'date-picker-day';
                    chooseDay.textContent = String(day);
                    chooseDay.setAttribute('aria-label', `${day} ${title.textContent}`);
                    chooseDay.addEventListener('click', () => {
                        input.value = `${String(day).padStart(2, '0')}/${String(visibleMonth + 1).padStart(2, '0')}/${visibleYear}`;
                        input.dispatchEvent(new Event('input', { bubbles: true }));
                        input.dispatchEvent(new Event('change', { bubbles: true }));
                        closeCalendar();
                        input.focus();
                    });
                    days.appendChild(chooseDay);
                }
                calendar.appendChild(days);
            };

            const positionCalendar = () => {
                const toggleRect = toggle.getBoundingClientRect();
                const calendarRect = calendar.getBoundingClientRect();
                let left = Math.min(
                    Math.max(8, toggleRect.left),
                    Math.max(8, window.innerWidth - calendarRect.width - 8)
                );
                const below = toggleRect.bottom + 4;
                const above = toggleRect.top - calendarRect.height - 4;
                let top;
                if (below + calendarRect.height <= window.innerHeight - 8) {
                    top = below;
                } else if (above >= 8) {
                    top = above;
                } else if (toggleRect.right + calendarRect.width <= window.innerWidth - 8) {
                    left = toggleRect.right + 8;
                    top = Math.min(
                        Math.max(8, toggleRect.top),
                        Math.max(8, window.innerHeight - calendarRect.height - 8)
                    );
                } else {
                    top = Math.max(8, window.innerHeight - calendarRect.height - 8);
                }
                calendar.style.left = `${left}px`;
                calendar.style.top = `${top}px`;
            };

            const closeCalendar = () => {
                calendar.hidden = true;
                toggle.setAttribute('aria-expanded', 'false');
                document.removeEventListener('pointerdown', handleOutsidePointer);
                document.removeEventListener('keydown', handleCalendarKeydown);
                window.removeEventListener('resize', positionCalendar);
                window.removeEventListener('scroll', positionCalendar, true);
                calendar.remove();
            };

            const handleOutsidePointer = (event) => {
                if (!calendar.contains(event.target) && !toggle.contains(event.target)) {
                    closeCalendar();
                }
            };

            const handleCalendarKeydown = (event) => {
                if (event.key === 'Escape') {
                    closeCalendar();
                    toggle.focus();
                }
            };

            const openCalendar = () => {
                if (!calendar.isConnected) document.body.appendChild(calendar);
                calendar.hidden = false;
                toggle.setAttribute('aria-expanded', 'true');
                positionCalendar();
                document.addEventListener('pointerdown', handleOutsidePointer);
                document.addEventListener('keydown', handleCalendarKeydown);
                window.addEventListener('resize', positionCalendar);
                window.addEventListener('scroll', positionCalendar, true);
            };

            renderCalendar();
            toggle.addEventListener('click', () => {
                if (calendar.hidden) {
                    openCalendar();
                } else {
                    closeCalendar();
                }
            });
            toggle.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    openCalendar();
                }
            });
        });
    }

    /**
     * Crea el formulario de la acción indicada (punto de entrada único).
     * @param {string} action Acción a realizar: ADD, EDIT, SEARCH, DELETE o SHOWCURRENT.
     * @param {Object|null} [datos=null] Fila de datos para las acciones que la necesitan.
     * @returns {void}
     */
    CreateForm(action, datos = null) {
        const accion = String(action || 'ADD').toUpperCase();
        const generador = this[`createForm_${accion}`];
        if (typeof generador !== 'function') {
            this.CreateFormal(accion);
            return;
        }
        if (['EDIT', 'DELETE', 'SHOWCURRENT'].includes(accion)) {
            generador.call(this, datos);
        } else {
            generador.call(this);
        }
    }

    /**
     * CreateFormal: crea formalmente el formulario para la acción indicada,
     * conecta las validaciones de campo y del submit.
     * @param {string} action Acción a realizar (ADD, EDIT, SEARCH).
     * @returns {void}
     */
    CreateFormal(action) {
        const entity = this.entidad;
        this.baseCreateForm(action);
        this.setFormAttributes(action, `${action}_submit_${entity.nombreentidad}`);
        entity.dom.colocarvalidaciones('form_iu', action);
    }

    /**
     * Configures the form method and optional submit handler for an action.
     * @param {string} action Form action to perform.
     * @param {string} [submitHandler] Name of the entity validation handler.
     * @returns {void}
     */
    setFormAttributes(action, submitHandler) {
        const form = document.getElementById('form_iu');
        if (!form) throw new Error(`No se encontró el formulario para ${action}.`);

        form.setAttribute('action', '');
        form.removeAttribute('onsubmit');
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            // Do not call the backend unless every field passes validation.
            if (submitHandler && this.entidad[submitHandler]() !== true) return;

            const submitButton = event.submitter;
            if (submitButton) submitButton.disabled = true;
            this.entidad[action]().finally(() => {
                if (submitButton) submitButton.disabled = false;
            });
        });
    }

    /**
     * Submits the active form as a new entity record.
     * @returns {Promise<void>}
     */
    async ADD() {
    this.sanitizeFormInputs();

    await this.entidad.peticionBackGeneral('form_iu', this.entidad.nombreentidad, 'ADD')
        .then((respuesta) => {
            if (respuesta['ok']) {
                this.entidad.dom.hide_element("Div_IU_form");
                // Pass true to reset filters and fetch ALL records
                this.SEARCH(true);
            } else {
                this.entidad.dom.abrirModalError(respuesta['code']);
            }
        });
    }
    
    /**
     * Submits the active form as an entity-record update.
     * @returns {Promise<void>}
     */
    async EDIT() {
        this.sanitizeFormInputs();
    
        await this.entidad.peticionBackGeneral('form_iu', this.entidad.nombreentidad, 'EDIT')
            .then((respuesta) => {
                if (respuesta['ok']) {
                    this.entidad.dom.hide_element("Div_IU_form");
                    // Pass true to reset filters and fetch ALL records
                    this.SEARCH(true);
                } else {
                    this.entidad.dom.abrirModalError(respuesta['code']);
                }
            });
    }
    
    /**
     * Submits the active form to delete the selected entity record.
     * @returns {Promise<void>}
     */
    async DELETE() {
        await this.entidad.peticionBackGeneral('form_iu', this.entidad.nombreentidad, 'DELETE')
            .then((respuesta) => {
                if (respuesta['ok']) {
                    this.entidad.dom.hide_element("Div_IU_form");
                    // Pass true to reset filters and fetch ALL records
                    this.SEARCH(true);
                } else {
                    this.entidad.dom.abrirModalError(respuesta['code']);
                }
            });
    }
    
    /**
     * Searches entity records and optionally clears the active search filter.
     * @param {boolean} [clearFilter=false] Whether to clear current filters.
     * @returns {Promise<void>}
     */
    async SEARCH(clearFilter = false) {
        const formElem = document.getElementById('form_iu');
        // Solo se usan los filtros de un formulario creado por ESTA instancia.
        // Al cambiar de entidad el #form_iu en el DOM es el de la entidad
        // anterior (con su DNI ya rellenado): usarlo como filtro de la nueva
        // búsqueda la vaciaba o la dejaba en solo lectura aparente.
        const formEsDeEstaInstancia = !!(formElem && formElem.dataset &&
            formElem.dataset.instancia === String(this.obtenerIdInstancia()));

        // Un ADD/EDIT/DELETE correcto puede pedir una recarga limpia y sin filtros.
        if (clearFilter && formElem && formEsDeEstaInstancia) {
            formElem.reset();
            // Also clear inner HTML to avoid leftover input values
            const container = document.getElementById('contenedor_IU_form');
            if (container) container.innerHTML = '';
        }

        const idForm = (clearFilter || !formEsDeEstaInstancia || formElem.tagName !== 'FORM') ? '' : 'form_iu';
        const isRelationEntity = this.esTablaRelacion();
        const relationSearchFilters = isRelationEntity && idForm === 'form_iu'
            ? this.getRelationSearchFilters(formElem)
            : {};
    
        await this.entidad.peticionBackGeneral(idForm, this.entidad.nombreentidad, 'SEARCH')
            .then(async (respuesta) => {
                // La respuesta llega tarde y la entidad ya cambió: no tocar
                // el DOM (tabla/formulario) de la entidad nueva.
                if (!this.esEntidadActual()) return;
                this.entidad.dom.hide_element('Div_IU_form');
    
                if (respuesta['code'] === 'RECORDSET_DATOS') {
                    // Normalize nested API data before a regular table or matrix uses it.
                    this.entidad.datos = (respuesta['resource'] || []).map(row => this.normalizeRowData(row));
                    if (this.entidad.datos && this.entidad.datos.length > 0) {
                        this.entidad.atributos = Object.keys(this.entidad.datos[0]);
                    }
                    this.entidad.dom.show_element('IU_manage_entity');
                    // OJO: el contenedor puede venir de una búsqueda vacía
                    // anterior con className='RECORDSET_VACIO' (que es una
                    // clave de traducción). Si no se limpia, el siguiente
                    // setLang() le escribe el mensaje de vacío encima y
                    // borra estas filas (pasaba tras cargar project).
                    const contenedorTabla = document.getElementById('IU_manage_table');
                    if (contenedorTabla) contenedorTabla.className = '';
                    if (isRelationEntity) {
                        await this.renderRelationMatrix(relationSearchFilters);
                    } else {
                        await this.loadForeignKeyOptions().catch((error) => {
                            if (!this.esEntidadActual()) return;
                            // No dejar raw FK sin explicar: el detalle debe ser visible.
                            console.error(`No se pudieron resolver FK en ${this.entidad.nombreentidad}; opciones ` +
                                `(referenceEntity/referenceKey/optionLabel). Revisar las entidades referenciadas y permisos.`, error);
                        });
                        if (!this.esEntidadActual()) return;
                        await this.entidad.crearTablaDatos(this.entidad.datos, this.entidad.mostrarespecial);
                    }
                } else if (isRelationEntity && respuesta['code'] === 'RECORDSET_VACIO' &&
                    Object.keys(relationSearchFilters).length > 0) {
                    this.entidad.datos = [];
                    this.entidad.dom.show_element('IU_manage_entity');
                    const contenedorTablaVacio = document.getElementById('IU_manage_table');
                    if (contenedorTablaVacio) contenedorTablaVacio.className = '';
                    await this.renderRelationMatrix(relationSearchFilters);
                } else {
                    // Sin filas tambien hay que mostrar la gestión (botones
                    // ADD/SEARCH y el mensaje): si no, una entidad vacía
                    // (p. ej. project sin registros) queda en blanco y sin
                    // forma de crear el primer registro.
                    this.entidad.dom.show_element('IU_manage_entity');
                    const tableElem = document.getElementById("IU_manage_table");
                    if (tableElem) {
                        tableElem.style.display = 'block';
                        tableElem.innerHTML = 'No se han encontrado elementos que coincidan con la búsqueda';
                        tableElem.className = 'RECORDSET_VACIO';
                    }
                }
            })
            .catch((error) => {
                if (!this.esEntidadActual()) return;
                console.error(`Error al buscar registros de ${this.entidad.nombreentidad}.`, error);
                this.entidad.dom.abrirModalError(
                    error.message || `No se pudieron cargar los registros de ${this.entidad.nombreentidad}.`
                );
            });
    }

    /**
     * Validates and submits the current form action.
     * @param {string} action Entity action to execute.
     * @returns {Promise<void>}
     */
    async submitEntityAction(action) {
        try {
            const response = await this.entidad.peticionBackGeneral(
                'form_iu',
                this.entidad.nombreentidad,
                action
            );

            if (!response || !response.ok) {
                this.entidad.dom.abrirModalError(response && response.code
                    ? response.code
                    : `No se pudo completar la acción ${action}.`);
                return;
            }

            this.entidad.dom.hide_element('Div_IU_form');
            const formContainer = document.getElementById('contenedor_IU_form');
            if (formContainer) formContainer.replaceChildren();
            await this.SEARCH();
        } catch (error) {
            console.error(`Error al ejecutar ${action} en ${this.entidad.nombreentidad}.`, error);
            this.entidad.dom.abrirModalError(error.message || `No se pudo completar la acción ${action}.`);
        }
    }

    /**
     * Loads related options and displays a form for creating a record.
     * @returns {Promise<void>}
     */
    async createForm_ADD() {
        const entity = this.entidad;
        // Fuera el formulario anterior (p. ej. un EDIT con la clave en solo
        // lectura): si la preparación falla, que no parezca el ADD nuevo.
        this.limpiarFormularioAnterior();
        if (!await this.prepareForeignKeyForm()) return;
        this.baseCreateForm('ADD');
        this.setFormAttributes('ADD', `ADD_submit_${entity.nombreentidad}`);
        entity.dom.colocarvalidaciones('form_iu', 'ADD');
        this.appendFormActions('ADD');
    }

    /**
     * Loads related options and displays a form for searching records.
     * @returns {Promise<void>}
     */
    async createForm_SEARCH() {
        const entity = this.entidad;
        this.limpiarFormularioAnterior();
        if (!await this.prepareForeignKeyForm()) return;
        this.baseCreateForm('SEARCH');
        this.setFormAttributes('SEARCH', `SEARCH_submit_${entity.nombreentidad}`);
        entity.dom.colocarvalidaciones('form_iu', 'SEARCH');
        this.appendFormActions('SEARCH');
    }

    /**
     * Displays a populated form for editing the selected record.
     * @param {Object} row Record to edit.
     * @returns {void}
     */
    createForm_EDIT(row) {
        const entity = this.entidad;
        this.baseCreateForm('EDIT');
        this.setFormAttributes('EDIT', `EDIT_submit_${entity.nombreentidad}`);
        entity.dom.rellenarvaloresform(row);
        this.sincronizarGruposFormulario();
        this.actualizarEnlaceFotoFormulario(row);

        (entity.fields || []).forEach((field) => {
            if (field.isPK || field.isFK || field.name === entity.fields[0]?.name) {
                const input = document.getElementById(field.name);
                if (input) input.setAttribute('readonly', 'true');
            }
        });
        entity.dom.colocarvalidaciones('form_iu', 'EDIT');
        this.appendFormActions('EDIT');
    }

    /**
     * Displays a read-only confirmation form for deleting a record.
     * @param {Object} row Record to delete.
     * @returns {void}
     */
    createForm_DELETE(row) {
        const entity = this.entidad;
        this.baseCreateForm('DELETE');
        this.setFormAttributes('DELETE');
        entity.dom.rellenarvaloresform(row);
        this.sincronizarGruposFormulario();
        this.actualizarEnlaceFotoFormulario(row);
        entity.dom.colocartodosreadonly('form_iu');
        this.bloquearGruposFormulario();
        this.appendFormActions('DELETE');
    }

    /**
     * Displays the selected record in a read-only form.
     * @param {Object} row Record to display.
     * @returns {void}
     */
    createForm_SHOWCURRENT(row) {
        const entity = this.entidad;
        this.baseCreateForm('SHOWCURRENT');
        entity.dom.rellenarvaloresform(row);
        this.sincronizarGruposFormulario();
        this.actualizarEnlaceFotoFormulario(row);
        entity.dom.colocartodosreadonly('form_iu');
        this.bloquearGruposFormulario();

        const form = document.getElementById('form_iu');
        if (form) this.appendFormActions('SHOWCURRENT');
    }

    
    /**
     * Adds Cancel and, when appropriate, Submit actions to the form dialog.
     * @param {string} action Form action determining which buttons to show.
     * @returns {void}
     * @throws {Error} If the form or its dialog cannot be found.
     */
    appendFormActions(action) {
        const form = document.getElementById('form_iu');
        if (!form) throw new Error('No se encontró el formulario para añadir sus botones.');

        const dialog = document.querySelector('#Div_IU_form .form-dialog')
            || document.getElementById('contenedor_IU_form')
            || document.getElementById('Div_IU_form');
        if (!dialog) throw new Error('No se encontró el diálogo para mostrar las acciones del formulario.');

        // Un solo pie de acciones; separado del formulario y sin contenedores redundantes.
        document.querySelectorAll('#Div_IU_form .form-actions').forEach((existingFooter) => existingFooter.remove());

        const footer = document.createElement('div');
        footer.className = 'form-actions';

        const cancel = document.createElement('button');
        cancel.type = 'button';
        cancel.className = 'secondary-action';
        cancel.textContent = this.getActionLabel('cancel_exit', 'Cancelar / Salir');
        cancel.addEventListener('click', () => this.entidad.dom.hide_element('Div_IU_form'));
        footer.appendChild(cancel);

        if (action !== 'SHOWCURRENT') {
            const submit = document.createElement('button');
            submit.id = 'submit_button';
            submit.type = 'submit';
            submit.setAttribute('form', 'form_iu');
            const icon = document.createElement('img');
            icon.src = `./iconos/${action}.png`;
            icon.alt = '';
            icon.setAttribute('aria-hidden', 'true');
            submit.appendChild(icon);
            submit.appendChild(document.createTextNode(this.getActionLabel(action, action)));
            footer.appendChild(submit);
        }

        dialog.appendChild(footer);
    }

    /**
     * Resolves a form-action label from translations, with a fallback.
     * @param {string} action Action name used to build the translation key.
     * @param {string} fallback Default label.
     * @returns {string} Translated or fallback label.
     */
    getActionLabel(action, fallback) {
        const key = `form_action_${action}`;
        return window.traduccion && window.traduccion[key]
            ? window.traduccion[key]
            : fallback;
    }

    /**
     * Escapes HTML-special characters before inserting a value into markup.
     * @param {*} value Value to escape.
     * @returns {string} HTML-escaped value.
     */
    escapeHtml(value) {
        return String(value).replace(/[&<>"']/g, (character) => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[character]);
    }

    /**
     * Turns a stored photo/file value into a safe link with a small preview.
     * @param {string} attribute Field name used to construct the file URL.
     * @param {string} value Stored filename or URL.
     * @returns {string} Safe preview markup, or the unchanged value for non-file fields.
     */
    cambiarmostrarespecial(attribute, value) {
        // Solo las columnas de foto/fichero se transforman; el resto se deja igual.
        if (!value) return '';
        if (!attribute.includes('foto') && !attribute.includes('file')) return value;

        const fileName = this.getStoredFileName(value);
        if (!fileName) return '';
        const safeValue = this.escapeHtml(fileName);
        const fileUrl = `http://193.147.87.202/ET2/filesuploaded/files_${attribute}/${encodeURIComponent(fileName)}`;
        return `<a href="${fileUrl}" target="_blank" title="${safeValue}">
            <img src="${fileUrl}" alt="${safeValue}" class="tabla-foto-preview"
                 onerror="this.onerror=null; this.src='./iconos/FILE.png';" />
        </a>`;
    }

    /**
     * Extracts and decodes the stored filename from a filename, URL, or preview markup.
     * @param {*} value Value that may contain a stored filename or URL.
     * @returns {string} Decoded filename, or an empty string when unavailable.
     */
    getStoredFileName(value) {
        if (typeof value !== 'string') return '';

        let fileValue = value.trim();
        if (!fileValue) return '';

        if (fileValue.includes('<')) {
            const parsedMarkup = new DOMParser().parseFromString(fileValue, 'text/html');
            fileValue = parsedMarkup.querySelector('img')?.getAttribute('src') ||
                parsedMarkup.querySelector('a')?.getAttribute('href') ||
                '';
        }

        if (!fileValue) return '';
        try {
            const url = new URL(fileValue, window.location.href);
            const fileName = url.pathname.split('/').filter(Boolean).pop() || '';
            return decodeURIComponent(fileName);
        } catch {
            const fileName = fileValue.split(/[\\/]/).filter(Boolean).pop() || '';
            try {
                return decodeURIComponent(fileName);
            } catch {
                return fileName;
            }
        }
    }

    /**
     * Adds the existing photo preview to an edit or read-only form.
     * @param {Object} row Record containing the stored filename.
     * @returns {void}
     */
    actualizarEnlaceFotoFormulario(row) {
        if (!row) return;

        // Una entidad puede tener varios campos de fichero (p. ej. cuatro fotos
        // de una ubicación): se genera la vista previa de cada uno.
        (this.entidad.fields || [])
            .filter((field) => field.type === 'file')
            .forEach((fileField) => {
                const storedFieldName = fileField.name.startsWith('nuevo_')
                    ? fileField.name.slice('nuevo_'.length)
                    : fileField.name;
                const hasStoredField = (this.entidad.fields || []).some((field) =>
                    field.name === storedFieldName && field.type !== 'file');
                const fileKey = hasStoredField ? storedFieldName : fileField.name;
                const fileName = this.getStoredFileName(row[fileKey] || row[fileField.name]);
                if (!fileName) return;
                const safeName = this.escapeHtml(fileName);
                const fileUrl = `http://193.147.87.202/ET2/filesuploaded/files_${fileKey}/${encodeURIComponent(fileName)}`;
                const preview = document.getElementById(`preview_${fileKey}`);
                let link = preview || document.getElementById(`link_${fileKey}`);

                if (!link) {
                    const input = document.getElementById(fileField.name) || document.getElementById(fileKey);
                    if (input && input.parentNode) {
                        link = document.createElement('a');
                        link.id = `link_${fileKey}`;
                        input.parentNode.insertBefore(link, input.nextSibling);
                    }
                }

                if (preview) {
                    preview.innerHTML = `<a href="${fileUrl}" target="_blank" title="${safeName}">
                        <img src="${fileUrl}" alt="${safeName}" class="tabla-foto-preview"
                            onerror="this.onerror=null; this.src='./iconos/FILE.png';" />
                    </a>`;
                } else if (link) {
                    link.href = fileUrl;
                    link.target = '_blank';
                    link.innerHTML = `<img src="${fileUrl}" alt="${safeName}" class="tabla-foto-preview"
                        onerror="this.onerror=null; this.src='./iconos/FILE.png';" />`;
                }
            });
    }
    
}
