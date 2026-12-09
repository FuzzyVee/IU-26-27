/**
 * Acceso HTTP al backend JRIARQ.
 *
 * Envía peticiones POST con `FormData` (controlador + acción) al `index.php`
 * del backend y devuelve la respuesta JSON.
 */
class ExternalAccess{

	constructor(){

	}

    /**
     * Realiza una petición al backend.
     * @param {string} formulario Id del formulario a enviar, o '' para enviar solo datos.
     * @param {string} controlador Nombre de la entidad/controlador del backend.
     * @param {string} action Acción a ejecutar (ADD, EDIT, DELETE, SEARCH, ...).
     * @param {Object|null} [datosextra=null] Campos adicionales de la petición.
     * @returns {Promise<Object>} Respuesta JSON del backend.
     */
    peticionBackGeneral(formulario, controlador, action, datosextra=null){

        var datos;
        
        if (formulario === ''){
            datos = new FormData();
        }
        else{
            var formulario = document.getElementById(formulario);
            datos = new FormData(formulario);
        }
    
        datos.append('controlador', controlador);
        datos.append('action', action);
    
        if (datosextra==null){}
        else{
            for(var clave in datosextra){
                datos.append(clave, datosextra[clave]);
            }
        }
        
        return new Promise(function(resolve) { 
            $.ajax({
                type :"POST",
                url : "http://193.147.87.202/ET2/index.php",
                data : datos,
                processData : false,
                contentType : false,
            })
            .done(res => {
                resolve(res);
            })
            .fail(res => {
                alert('error : '+res.status);
            })
    
        });
    
    }


}