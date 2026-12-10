/**
 * Utilidades sobre campos de formulario HTML.
 *
 * Crea inputs, selecciona ficheros y rellena valores de elementos del DOM.
 * @class
 * @extends dom_form
 * @ignore
 */
class dom_fields extends dom_form{

    /** Inicializa la clase de campos de formulario. */
    constructor(){
		super();
    }

/**
	 * crea un elemento del DOM y lo devuelve
	 * 
	 * @param {string} contenedor componente donde esta colocado o debe colocarse el elemento a tratar
	 * @param {string} tag html a crear
	 * @param {string} tipo del tag si corresponde 
	 * @param {string} nombrecampo name e id del tag html a crear
	 * @param {object} valores objeto con los valores a colocar en el tad
	 * @param {object} extra objeto opcional con los valores que se consideren necesarios para crear o manipular
	 *  objetos hmtl
	 * @returns void
	 */
	crearElementoHtml(contenedor, tag, nombrecampo, valores, extra=null){

		switch (tag){
			case 'input':
				for (var clave in valores){
					var nombrecampo = clave;
					var valorcampo = valores[nombrecampo];
					var element = this.createInput(nombrecampo, 'text');
					this.fillElementValue(element, valorcampo);
					this.colocarelemento(element, contenedor);			
				}				
				break;
			case 'file':
				element = this.createInput(nombrecampo, 'file');
				this.fillElementFile(element, valores);
				this.colocarelemento(element, contenedor);
				break;
			case 'submit':
				element = this.createInput(nombrecampo, 'input');
				element.type = 'submit';
				this.fillElementFile(element, valores);
				this.colocarelemento(element, contenedor);
				break;
			default: // este lo uso para crear los span y los a de los errores sin valor
				element = document.createElement(tag);
				element.id = nombrecampo;
				this.fillElementValue(element, '');
				this.colocarelemento(element, contenedor);
				break;	
		}

	}

	/**
	 * 
	 * crea un elemento input proporcionandole su nombre y su tipo
	 * @param {string} nombre nombre el elemento input, se usa tambien como id 
	 * @param {string} tipo del input
	 * @returns elemento input creado
	 */

	createInput(nombre, tipo){
		var newElement = document.createElement('input');
		newElement.type = tipo;
		newElement.id = nombre;
		newElement.name = nombre;
		return newElement;
	}

	/**
	 * rellena el valor de un objeto simple del DOM
	 * @param {object} elemento se le pasa el objeto del DOM 
	 * @param {string} valor valor a colocar en el objeto DOM
	 */

	fillElementValue(elemento, valor){
		elemento.setAttribute('value', valor);
	}

	/**
	 * Rellena el valor de un objeto file para ponerselo a un elemento DOM input file
	 * @param {*} elemento elemento input file DOM
	 * @param {*} valores del fichero que se incluye en el elemento.
	 */
	fillElementFile(elemento, valores){
	
		// creo objeto html sino tengo cargado el formulario (para crear cada elemento dinamicamente dentro del form)
        // construyo objeto file y relleno valor para prueba
        if (Object.values(valores).length > 0){
                              
			var fichero = Object.keys(valores)[0];			
			var definicion = valores[fichero];
			var nombrefichero, tipomime, maxsize;
			// Los datos de test pueden traer solo el nombre del fichero o un objeto
			// con las propiedades usadas por las validaciones.
			if (typeof definicion === 'string') {
				nombrefichero = definicion;
				tipomime = undefined;
				maxsize = 1;
			} else {
				nombrefichero = definicion.format_name_file;
				tipomime = definicion.type_file;
				maxsize = definicion.max_size_file;
			}

			// Se simula el fichero con DataTransfer: un input file no acepta un nombre directamente.
			var file = new File([new ArrayBuffer(maxsize)], nombrefichero ,{type:tipomime, webkitRelativePath:"C:\\fakepath\\"+nombrefichero});
					
			// Create a data transfer object. Similar to what you get from a `drop` event as `event.dataTransfer`
			const dataTransfer = new DataTransfer();

			// Add your file to the file list of the object
			dataTransfer.items.add(file);

			// Save the file list to a new variable
			const fileList = dataTransfer.files;

			// Set your input `files` to the file list
			elemento.files = fileList;

        }
		else{
			const dataTransfer = new DataTransfer();
			const fileList = dataTransfer.files;
			elemento.files = fileList;
		}
	
	}

	

}
