/**
 * Utilidades sobre formularios HTML.
 *
 * Coloca validaciones y botones en un formulario, rellena valores desde una
 * fila de datos y gestiona campos de solo lectura.
 * @class
 * @extends dom
 * @ignore
 */
class dom_form extends dom{

    /** Inicializa la clase de formularios. */
    constructor(){
		super();
    }

    /**
	 * Coloca en el formulario para cada elemento de entrada un evento (dependiente
	 * del tipo de elemento) al cual enlaza la validacion de ese campo para la accion
	 * que se le indica
	 * 
	 * @param {String} accion  accion a realizar en el formulario
	 */
	colocarvalidaciones(idform, accion){
		
		let evento;
		//obtener campos del formulario
        	let campos = document.forms[idform].elements;
        	//recorrer todos los campos
        	for (let i=0;i<campos.length;i++) {
			// onblur para campos de texto; onchange para selects y ficheros.
			if ((document.getElementById(campos[i].id).tagName == 'INPUT') && 
				(document.getElementById(campos[i].id).type !== 'file')){
		                evento = 'onblur';
			}
			else{
				evento = 'onchange';
			}
			
			if (document.getElementById(campos[i].id).type == 'submit'){}
			else{
				document.getElementById(campos[i].id).setAttribute (evento,'entidad.'+accion+'_'+campos[i].id+'_validation'+'();');
			}		        
		}
	}

	/**
	 * rellena cada elemento del formulario con el valor que viene en la fila
	 * 
	 * @param {Object} parametros el objeto con la información de la fila
	 * trae por cada atributo su id y su valor
	 */
	rellenarvaloresform(parametros){
		
		//obtener campos del formulario
        	let campos = document.forms['form_iu'].elements;
        	//recorrer todos los campos
        	for (let i=0;i<campos.length;i++) {
				switch (document.getElementById(campos[i].id).type){
					case 'file':
						break;
					case 'submit':
						break;
					case 'textarea':
						document.getElementById(campos[i].id).innerHTML = parametros[campos[i].id];
					default:
						document.getElementById(campos[i].id).value = parametros[campos[i].id];
				}
        	}

		// Las fechas del backend (aaaa-mm-dd) se muestran en el calendario como dd/mm/aaaa.
		for (let i=0;i<campos.length;i++) {
			const elemento = document.getElementById(campos[i].id);
			if (!elemento || elemento.getAttribute('data-date-picker') !== 'true') continue;
			const iso = /^(\d{4})-(\d{2})-(\d{2})/.exec(elemento.value || '');
			if (iso) elemento.value = `${iso[3]}/${iso[2]}/${iso[1]}`;
		}
	}

	/**
	 * 
	 * @param {String} idform id del formulario en donde se van a colocar todos sus elementos a readlonly true
	 */
	colocartodosreadonly(idform){
		let campos = document.forms[idform].elements;
        //recorrer todos los campos
        for (let i=0;i<campos.length;i++) {
			document.getElementById(campos[i].id).setAttribute('readonly',true);
		}
	}
}