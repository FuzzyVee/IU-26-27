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
			// Los miembros de un grupo radio/checkbox no tienen id propio:
			// su validacion vive en el campo espejo oculto.
			const elemento = document.getElementById(campos[i].id);
			if (!elemento) continue;
			// onblur para campos de texto; onchange para selects y ficheros.
			if ((elemento.tagName == 'INPUT') && 
				(elemento.type !== 'file')){
		                evento = 'onblur';
			}
			else{
				evento = 'onchange';
			}
			
			if (elemento.type == 'submit'){}
			else{
				elemento.setAttribute (evento,'entidad.'+accion+'_'+campos[i].id+'_validation'+'();');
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
				const elemento = document.getElementById(campos[i].id);
				if (!elemento) continue; // miembros de grupos radio/checkbox
				switch (elemento.type){
					case 'file':
						break;
					case 'submit':
						break;
					case 'textarea':
						elemento.innerHTML = parametros[campos[i].id];
					default:
						elemento.value = parametros[campos[i].id];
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
			const elemento = document.getElementById(campos[i].id);
			if (!elemento) continue; // miembros de grupos radio/checkbox
			elemento.setAttribute('readonly',true);
		}
	}
}