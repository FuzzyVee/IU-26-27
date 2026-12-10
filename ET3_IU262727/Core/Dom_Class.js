/**
 * Utilidades de manipulación del DOM de la interfaz.
 *
 * Encadena la jerarquía dom_table -> dom_form -> dom_fields y añade helpers
 * para mostrar/ocultar elementos, mensajes de error y selects de columnas.
 * @ignore
 */
class dom extends dom_table {

	/** Inicializa la cadena de herencia de utilidades DOM. */
	constructor(){
		super()
	}

		/**
	 * pone visible block el elemento con el id proporcionado
	 * @param {string} id id de un elemento html
	 */
	show_element(id){
		document.getElementById(id).style.display = 'block';
	}

	/**
	 * pone la propiedad style.display del elemento id a none
	 * @param {String} id 
	 */
	hide_element(id){
		document.getElementById(id).style.display = 'none';
	}

	/**
	 	Modifica el aspecto del campo en función de si tiene un error. Borde rojo y mensaje de error si tiene error
		@param {string} id es el id del campo del formulario al cual se va mostrar el error 
		@param {string} codigoerror es el código del error a mostrar para ese campo del formulario
		
	*/
	mostrar_error_campo(id, codigoerror){
		document.getElementById('span_error_'+id).style.display = 'inline';
		document.getElementById('error_'+id).innerHTML = codigoerror;
		document.getElementById(id).style.borderBlockColor = 'red';
		document.getElementById('error_'+id).classList.add(codigoerror);
		// Se enfoca el campo con error sin hacer scroll: antes se enfocaba el
		// botón de submit y la vista saltaba al final del formulario.
		const campo = document.getElementById(id);
		if (campo && typeof campo.focus === 'function') {
			campo.focus({ preventScroll: true });
		}
		setLang();
	}
	/**
	 	Modifica el aspecto del campo en función de si no tiene un error. Borde verde si correcto
		
		@param {string} id es el id del campo del formulario al cual se va mostrar el error 
		@param {string} codigoerror es el código del error a mostrar para ese campo del formulario
		
	*/
	mostrar_exito_campo(id){
		document.getElementById('span_error_'+id).style.display = 'none';
		document.getElementById('error_'+id).innerHTML = '';
		document.getElementById(id).style.borderBlockColor = 'green';
	}

	/**
	 * abrir el modal de error de accion indicando el codigo de error
	 * @param {*} errorMsg 
	 */
	abrirModalError(errorMsg) {
        document.getElementById('error_action_modal').style.display = 'block';
        document.getElementById('modal_action_overlay').style.display = 'block';
		// El mensaje se muestra con su clase para que setLang lo traduzca.
        document.getElementById('error_action_msg').className = errorMsg;
        setLang();
    }

		
	/**
	 * cerrar el modal de error de accion
	 */
    cerrarModalError(){
        document.getElementById('error_action_modal').style.display = 'none';
        document.getElementById('modal_action_overlay').style.display = 'none';
        document.getElementById('error_action_msg').removeAttribute('class');
    }
	/**
	 * vacia el contenido de un div
	 * @param {string} iddiv id del un contenedor div
	 */
	vaciarDiv(iddiv){
		document.getElementById(iddiv).innerHTML = '';
	}

	/**
	 * coloca el elemento en el contenedor con el div indicado
	 * @param {object} elemento elemento DOM a colocar 
	 * @param {string} divdestino id del contenedor donde se va colocar el elemento
	 */
	colocarelemento(elemento, divdestino){
		document.getElementById(divdestino).append(elemento);
	}

	/**
	 * Redibuja el select en funcion del contenido de columnasamostrar
	 * 
	 * @param {*} columnasamostrar 
	 * @param {*} atributos 
	 */
	// Una opción por atributo; className = atributo para que setLang la traduzca.
	crearSeleccionablecolumnas(columnasamostrar,atributos){

		document.getElementById("seleccioncolumnas").innerHTML = '';
		
		for (let atributo of atributos){

			var optionselect = document.createElement('option');
			optionselect.className = atributo;
			optionselect.innerHTML = atributo;
			var textofuncion = "entidad.modificarcolumnasamostrar('"+atributo+"');";
			optionselect.setAttribute("onclick",textofuncion);
			if (columnasamostrar.includes(atributo)){
				optionselect.selected = true;
			}
			document.getElementById("seleccioncolumnas").append(optionselect);
		}
		setLang();

	}

	/**
	 * muestra o no las columnas de la tabla segun indique columnasamostrar
	 */
	mostrarocultarcolumnas(columnasamostrar, atributos){

		var estadodisplay = '';
		// recorro todos los atributos de la tabla
		for (let columna of atributos){
			// si el atributo esta en columnas a mostrar 
			// lo dejo como esta
			if (columnasamostrar.includes(columna)){
				estadodisplay = '';
			}
			// si el atributo no esta en columnas a mostrar lo oculto
			else{
				estadodisplay = 'none';
			}
			// th lleva varias clases (class~=); td lleva una sola clase exacta.
			document.querySelector("th[class~='tabla-th-"+columna+"']").style.display = estadodisplay;
			let arraytds = document.querySelectorAll("td[class='tabla-td-"+columna+"']");
			for (let i=0;i<arraytds.length;i++){
				arraytds[i].style.display = estadodisplay;
			}
		}


	}
}

	/**
 * if id and mode switch the state of display of html element(id) to 'none' or 'block'/'inline'
 * if 'on'/'off' force html element (id) to show or hide
 * 
 * 
 * @param {string} id  id of html element to show/hide
 * @param {string} mode 'block'/'inline'
 * @param {string} ponerestado 'on'/'off'
 * @ignore
 */

	function switch_display_mode(id,mode, ponerestado=null){

	if (ponerestado == 'on'){
		document.getElementById(id).style.display = mode;
	}
	else{
		if (ponerestado == 'off'){
		document.getElementById(id).style.display = 'none';
		}
		else{ 
			if (document.getElementById(id).style.display == 'none'){
				document.getElementById(id).style.display = mode;
			}
			else{
				document.getElementById(id).style.display = 'none';
			}
		}
	}
}
