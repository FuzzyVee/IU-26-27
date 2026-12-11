/**
 * Construcción de tablas HTML a partir de arrays de objetos.
 * @ignore
 */
class dom_table {

	/** Inicializa la clase de tablas del DOM. */
	constructor(){

	}

	/**
	 * 
	 * @param {string} idcomponente id where the table is placed
	 * @param {object} test_result iterable object with object with associatives keys and data
	 * @param {object} marked [to implement] iterable object with information for changing the aspect of a column 
	 */

	// La cabecera se construye con las claves de la primera fila y el cuerpo con todas.
	showData(idcomponente, test_result, marked=null){
		
		switch_display_mode(idcomponente,'block','on');
		// Sin la clase anterior: si el contenedor venía de un RECORDSET_VACIO,
		// su clase es una clave de traducción y setLang() sobrescribiría
		// esta tabla con el mensaje de vacío.
		document.getElementById(idcomponente).className = '';
		document.getElementById(idcomponente).innerHTML = '';

		var mitabla = document.createElement('table');
		mitabla.id = 'tablaresultadostest';

		document.getElementById(idcomponente).append(mitabla);
		
		var micabeceratabla = document.createElement('thead');
		mitabla.append(micabeceratabla);
		
		var micuerpotabla = document.createElement('tbody');
		mitabla.append(micuerpotabla);
		
		/**
		 * Recibe datos en un objeto con clave asociativa lo recorre para construir las columnas de la fila
		 * recibe un parametro tag para saber si utilizar un th o un td en el tr
		 * @param {object} datosfila
		 * @param {string} tag 
		 */
		/**
		 * Construye una fila <tr> con celdas th/td a partir de un objeto de datos.
		 * @param {Object} datosfila Valores de la fila.
		 * @param {string} tag 'th' o 'td'.
		 * @param {Object} marked Celdas a resaltar.
		 * @returns {HTMLTableRowElement} Fila construida.
		 */
		const filadatos = (datosfila,tag, marked) => {


			var trelement = document.createElement('tr');
			
			

			for (let clave in datosfila) {
				var colelement = document.createElement(tag);
				colelement.name = 'columna_'+clave;
				colelement.classList.add('tabla-'+tag+'-'+clave);
				// td admite HTML (botones de acción); th solo muestra el nombre de la columna.
				if (tag == 'td'){
					colelement.innerHTML = datosfila[clave];
				}
				else{
					colelement.innerHTML = clave;
					colelement.classList.add(clave);
				}
				if (!(marked === null)){
					var marcados = Object.keys(marked);
					if (marcados.includes(clave)){
						if (marked[clave].value == datosfila[clave])
						{
							colelement.setAttribute('style',marked[clave].style);
						}
					}
				} 
				trelement.append(colelement); 
			};	

			return trelement;
			
		};

		/**
		 * Vuelca los datos en la cabecera y el cuerpo de la tabla.
		 * @param {Array<Object>} datos Filas a mostrar.
		 * @returns {void}
		 */
		const misdatos = (datos) => {
		
			// incluyo fila cabecera
			micabeceratabla.append(filadatos(datos[0], 'th', {}));
			
			// incluyo filas datos
			for (var i=0;i<datos.length;i++){
				micuerpotabla.append(filadatos(datos[i],'td', marked));
			}
			
		}

		misdatos(test_result);
		setLang();

	}


}



