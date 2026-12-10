/**
 * Extensión de las utilidades de campos con soporte de ventana de resultados.
 * @class
 * @extends dom_fields
 * @ignore
 */
class entity_dom_fields extends dom_fields {
    /** Inicializa la clase. */
    constructor() {
        super();
    }

    /**
     * Muestra datos en el contenedor indicado y, si son resultados de tests,
     * los lleva además a su ventana emergente.
     * @param {string} idcomponente Id del contenedor.
     * @param {Object} test_result Datos a mostrar.
     * @param {Object|null} [marked=null] Celdas a resaltar.
     * @returns {void}
     */
    showData(idcomponente, test_result, marked = null) {
        super.showData(idcomponente, test_result, marked);
        if (idcomponente === 'IU_Test_result_nofile') {
            this.mostrarVentanaResultadosTests(document.getElementById(idcomponente));
        }
    }

    /**
     * Abre una ventana emergente con los resultados de los tests.
     * @param {HTMLElement} [resultsContainer] Contenedor con los resultados.
     * @returns {void}
     * @throws {Error} Si el navegador bloquea la ventana emergente.
     */
    mostrarVentanaResultadosTests(resultsContainer = document.getElementById('IU_Test_result_nofile')) {
        if (!resultsContainer) {
            throw new Error('No se encontró el contenedor de resultados de tests.');
        }

        const translations = window.traduccion || {};
        const popup = window.open('', 'test_results_popup', 'popup=yes,width=1200,height=800,resizable=yes,scrollbars=yes');
        if (!popup) {
            resultsContainer.style.display = 'block';
            throw new Error(translations.test_popup_blocked ||
                'El navegador bloqueó la ventana de resultados. Permite las ventanas emergentes e inténtalo de nuevo.');
        }

        const popupDocument = popup.document;
        popupDocument.open();
        popupDocument.write('<!doctype html><html><head><meta charset="UTF-8"></head><body></body></html>');
        popupDocument.close();
        popupDocument.documentElement.lang = document.documentElement.lang;

        document.querySelectorAll('link[rel="stylesheet"], style').forEach((styleElement) => {
            const copiedStyle = styleElement.cloneNode(true);
            if (copiedStyle.tagName === 'LINK') copiedStyle.href = styleElement.href;
            popupDocument.head.appendChild(copiedStyle);
        });

        const titleText = translations.test_results_title || 'Resultados de tests';
        popupDocument.title = titleText;

        // Los estilos del popup viven en Base/css/EstiloDinamico.css; el popup
        // copia los <link> del documento, por lo que ya los hereda.
        void 0;

        const header = popupDocument.createElement('header');
        header.className = 'test-results-popup-header';
        const title = popupDocument.createElement('h1');
        title.textContent = titleText;
        const closeButton = popupDocument.createElement('button');
        closeButton.type = 'button';
        closeButton.className = 'test-results-popup-close';
        closeButton.textContent = translations.test_close || 'Cerrar';
        closeButton.addEventListener('click', () => popup.close());
        header.append(title, closeButton);

        const content = popupDocument.createElement('main');
        content.className = 'test-results-popup-content';
        while (resultsContainer.firstChild) {
            content.appendChild(popupDocument.adoptNode(resultsContainer.firstChild));
        }

        popupDocument.body.replaceChildren(header, content);
        resultsContainer.style.display = 'none';
        popup.focus();
    }

}
