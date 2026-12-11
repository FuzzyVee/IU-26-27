// Utilidades de búsqueda y autocompletado sobre selects.

/**
 * Normaliza texto: minúsculas, sin acentos y sin espacios sobrantes.
 * @param {string} str Texto a normalizar.
 * @returns {string} Texto normalizado.
 * @ignore
 */
function normalizeStr(str) {
    return (str || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

/**
 * Comprueba si un texto coincide con la consulta por subcadena o por palabras.
 * @param {string} targetText Texto donde buscar.
 * @param {string} queryStr Texto buscado.
 * @returns {boolean} true si hay coincidencia (o la consulta está vacía).
 * @ignore
 */
function flexibleMatch(targetText, queryStr) {
    const normTarget = normalizeStr(targetText);
    const normQuery = normalizeStr(queryStr);
    if (!normQuery) return true;
    if (normTarget.includes(normQuery)) return true;

    const queryTokens = normQuery.split(/\s+/).filter(Boolean);
    return queryTokens.length > 1 && queryTokens.every(token => normTarget.includes(token));
}

/**
 * Sustituye un <select> por un campo de autocompletado con sugerencias
 * dinámicas, manteniendo el select original oculto para las validaciones.
 * @param {string} selectId Id del select a transformar.
 * @param {string} [placeholderText='Escribe para buscar...'] Texto de ayuda.
 * @returns {void}
 * @ignore
 */
function attachSelectAutocomplete(selectId, placeholderText = "Escribe para buscar...") {
   
    const select = document.getElementById(selectId);
    if (!select || select.tagName !== 'SELECT') return;

    const inputId = `ac_input_${selectId}`;

    // Forward validation calls from ac_input_[selectId] to [selectId]
    ['ADD', 'EDIT', 'SEARCH'].forEach((action) => {
        const targetMethod = `${action}_${selectId}_validation`;
        const aliasMethod = `${action}_${inputId}_validation`;

        if (window.entidad) {
            window.entidad[aliasMethod] = function() {
                if (typeof window.entidad[targetMethod] === 'function') {
                    return window.entidad[targetMethod]();
                }
                return true;
            };
        }
    });
    
    // Si ya fue procesado, no duplicar
    if (document.getElementById(`ac_wrapper_${selectId}`)) return;

    // Ocultar el select original para no alterar las validaciones de la entidad
    select.style.display = 'none';

    // Crear el contenedor envolvente del autocompletado
    // El select sigue existiendo (oculto): es la fuente de verdad para las
    // validaciones y para el valor que se envía al backend.
    const wrapper = document.createElement('div');
    wrapper.id = `ac_wrapper_${selectId}`;
    wrapper.className = 'autocomplete-wrapper';
    wrapper.style.position = 'relative';
    wrapper.style.width = '100%';

    // Crear el único campo de texto visible
    const input = document.createElement('input');
    input.type = 'text';
    input.id = `ac_input_${selectId}`;
    input.className = 'autocomplete-input';
    input.placeholder = placeholderText;
    input.autocomplete = 'off';

    // Si el select ya tiene un valor cargado, mostrarlo en el input
    if (select.selectedIndex >= 0 && select.options[select.selectedIndex].value !== '') {
        input.value = select.options[select.selectedIndex].text || select.value;
    }

    // Crear el menú desplegable flotante para sugerencias
    const listContainer = document.createElement('div');
    listContainer.id = `ac_list_${selectId}`;
    listContainer.className = 'autocomplete-list';
    listContainer.hidden = true;

    // Insertar elementos en el DOM
    select.parentNode.insertBefore(wrapper, select);
    wrapper.appendChild(input);
    wrapper.appendChild(listContainer);
    wrapper.appendChild(select); // Mantener el select oculto dentro del wrapper

    const form = select.closest('form');
    let currentFocus = -1;

    // Función para renderizar las sugerencias dinámicas
    // Renderizar sugerencias en tiempo real
    const renderSuggestions = () => {
        const query = input.value.trim();
        listContainer.innerHTML = '';
        currentFocus = -1;
    
        // Si el usuario borró todo el texto, el select vuelve al valor por defecto ("-- Seleccionar --")
        if (!query) {
            listContainer.hidden = true;
            select.value = ''; 
            select.dispatchEvent(new Event('change', { bubbles: true }));
            return;
        }
    
        // 1. Filtrar ignorando la opción vacía "-- Seleccionar --"
        const validOptions = Array.from(select.options).filter(opt => opt.value !== '');
    
        // 2. Buscar coincidencias por DNI, Nombre o ID
        // Se filtra por el texto visible o por el valor (nombre o DNI/ID).
        const matches = validOptions.filter(opt => 
            flexibleMatch(opt.text, query) || flexibleMatch(opt.value, query)
        );
    
        if (matches.length === 0) {
            listContainer.hidden = true;
            return;
        }
    
        // 3. Mostrar hasta 8 sugerencias
        matches.slice(0, 8).forEach((opt) => {
            const item = document.createElement('div');
            item.className = 'autocomplete-item';
            item.textContent = opt.text;  
    
            // Al elegir una sugerencia se sincronizan input visible y select oculto.
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                const comodin = select.querySelector('option[data-comodin="1"]');
                if (comodin && comodin !== opt) comodin.remove();
                input.value = opt.text;       // Texto visible en el input
                select.value = opt.value;     // Valor real (DNI/ID) asignado al select oculto
                listContainer.hidden = true;
    
                // Disparar la validación nativa de la entidad
                select.dispatchEvent(new Event('change', { bubbles: true }));
            });
            listContainer.appendChild(item);
        });
    
        listContainer.hidden = false;
    };

    const selectOption = (opt) => {
        const comodin = select.querySelector('option[data-comodin="1"]');
        if (comodin && comodin !== opt) comodin.remove();
        input.value = opt.text;
        select.value = opt.value;
        listContainer.hidden = true;
        // Disparar evento change en el select para las validaciones de la entidad
        select.dispatchEvent(new Event('change', { bubbles: true }));
    };

    // Eventos de teclado y escritura
    input.addEventListener('input', () => {
        // Al escribir o borrar con retroceso, actualizar las sugerencias
        renderSuggestions();

        // Intentar hacer match exacto si el usuario escribió el DNI completo a mano
        // Si lo escrito coincide exactamente con una opción, se selecciona.
        // Si NO existe como opción, se mantiene una opción comodín con lo
        // tecleado: el select es la fuente de verdad para las validaciones,
        // y asignarle un valor inexistente lo vaciaba (fallaba por requerida
        // antes de llegar a la validación personalizada del campo).
        const typed = input.value.trim();
        const exactMatch = Array.from(select.options).find(opt =>
            opt.dataset.comodin !== '1' && opt.value.toLowerCase() === typed.toLowerCase()
        );
        if (exactMatch) {
            select.value = exactMatch.value;
        } else if (typed) {
            let comodin = select.querySelector('option[data-comodin="1"]');
            if (!comodin) {
                comodin = document.createElement('option');
                comodin.dataset.comodin = '1';
                select.appendChild(comodin);
            }
            comodin.value = typed;
            comodin.textContent = typed;
            select.value = typed;
        } else {
            select.value = '';
        }
    });

    input.addEventListener('keydown', (e) => {
        const items = listContainer.getElementsByClassName('autocomplete-item');

        if (e.key === 'ArrowDown') {
            currentFocus++;
            addActive(items);
        } else if (e.key === 'ArrowUp') {
            currentFocus--;
            addActive(items);
        } else if (e.key === 'Enter') {
            // Enter elige la sugerencia activa y salta al siguiente campo.
            e.preventDefault();
            e.stopPropagation();

            if (currentFocus > -1 && items[currentFocus]) {
                items[currentFocus].click();
            }
            const fields = form
                ? Array.from(form.elements).filter((element) =>
                    /^(INPUT|SELECT|TEXTAREA)$/.test(element.tagName) &&
                    element.type !== 'hidden' &&
                    !element.disabled &&
                    element.getClientRects().length > 0
                )
                : [];
            const currentIndex = fields.indexOf(input);
            if (currentIndex !== -1) fields[currentIndex + 1]?.focus();
        } else if (e.key === 'Escape') {
            listContainer.hidden = true;
        }
    });

    const addActive = (items) => {
        if (!items || !items.length) return;
        Array.from(items).forEach(item => item.classList.remove('autocomplete-active'));
        if (currentFocus >= items.length) currentFocus = 0;
        if (currentFocus < 0) currentFocus = items.length - 1;
        items[currentFocus].classList.add('autocomplete-active');
        items[currentFocus].scrollIntoView({ block: 'nearest' });
    };

    // Cerrar sugerencias al hacer clic fuera
    // Cerrar la lista al hacer clic fuera del autocompletado.
    document.addEventListener('click', (e) => {
        if (!wrapper.contains(e.target)) {
            listContainer.hidden = true;
        }
    });

    // Sincronización al enviar el formulario (Submit)
    // Al enviar, se asegura de que el select tiene el valor final.
    if (form) {
        form.addEventListener('submit', () => {
            const query = input.value.trim();
            const matchedOpt = Array.from(select.options).find(opt =>
                opt.value.toLowerCase() === query.toLowerCase() ||
                opt.text.toLowerCase() === query.toLowerCase()
            );
            if (matchedOpt) {
                select.value = matchedOpt.value;
            }
        });
    }
}