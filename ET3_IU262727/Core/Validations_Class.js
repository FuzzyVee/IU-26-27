/**
 * Utilidades de validación de campos de formulario.
 *
 * Cada método recibe el id del elemento HTML y el criterio a comprobar y
 * devuelve true/false (o undefined si el tipo de elemento no aplica).
 * @ignore
 */
class Validations{

	constructor(){
		
	}

	/**
	 * Comprueba que el valor del campo tiene al menos `minsize` caracteres.
	 * @param {string} id Id del elemento del formulario.
	 * @param {number} minsize Longitud mínima.
	 * @returns {boolean|undefined} true si cumple, false si no; undefined para tipos no soportados.
	 */
	min_size(id, minsize){
		let elemento = document.getElementById(id);
		switch (elemento.tagName){
			case 'INPUT':
				switch (elemento.type){
					case 'number':
					case 'email':
					case 'text':
						let valorelemento = elemento.value;
						if (valorelemento.length<minsize){
							return false;
						}
						else{
							return true;
						}
						break;
					case 'file':
						break;
					default:
						break;
				
				}
				break;
			case 'SELECT':
				break;
			default:
				break;
		}

	}

	/**
	 * Comprueba que el valor del campo no supera `maxsize` caracteres.
	 * @param {string} id Id del elemento del formulario.
	 * @param {number} maxsize Longitud máxima.
	 * @returns {boolean|undefined} true si cumple, false si no; undefined para tipos no soportados.
	 */
	max_size(id, maxsize){
		let elemento = document.getElementById(id);
		switch (elemento.tagName){
			case 'INPUT':
				switch (elemento.type){
					case 'number':
					case 'email':
					case 'text':
						let valorelemento = elemento.value;
						if (valorelemento.length>maxsize){
							return false;
						}
						else{
							return true;
						}
						break;
					case 'file':
						break;
					default:
						break;
				
				}
				break;
			case 'SELECT':
				break;
			default:
				break;
		}

	}

	/**
	 * Comprueba el valor del campo contra una expresión regular.
	 * @param {string} id Id del elemento HTML.
	 * @param {string} exprreg Expresión regular de comprobación.
	 * @returns {boolean} Resultado de la comprobación.
	 */
	format(id, exprreg){
		let expresionregular = new RegExp(exprreg);
		let valor = document.getElementById(id).value;
		return expresionregular.test(valor);
	}

	/**
	 * Comprueba si el input de fichero tiene un fichero seleccionado.
	 * @param {string} id Id del input de tipo file.
	 * @returns {boolean} true si hay fichero.
	 */
	exist_file(id){
		let objfile = document.getElementById(id);
		if (objfile.files.length == 0){
			return false;
		}
		return true;
	}
	/**
	 * Comprueba que el fichero seleccionado no supera el tamaño máximo.
	 * @param {string} id Id del input de tipo file.
	 * @param {number} maxsize Tamaño máximo en bytes.
	 * @returns {boolean} true si cumple.
	 */
	max_size_file(id, maxsize){
		let objfile = document.getElementById(id);
		if (objfile.files[0].size>maxsize){
			return false;
		}
		return true;
	}

	/**
	 * Comprueba que el tipo MIME del fichero está entre los permitidos.
	 * @param {string} id Id del input de tipo file.
	 * @param {Array<string>} array_tipos Tipos MIME permitidos.
	 * @returns {boolean} true si el tipo es válido.
	 */
	type_file(id, array_tipos){
		let objfile = document.getElementById(id);
		if (!(array_tipos.includes(objfile.files[0].type))){
			return false;
		}
		return true;
	}

	/**
	 * Comprueba el nombre del fichero seleccionado contra una expresión regular.
	 * @param {string} id Id del input de tipo file.
	 * @param {string} exprreg Expresión regular del nombre.
	 * @returns {boolean} true si el nombre es válido.
	 */
	format_name_file(id, exprreg){
		let objfile = document.getElementById(id);
		let expresionregular = new RegExp(exprreg);
		let valor = objfile.files[0].name;
		return expresionregular.test(valor);
	}

}