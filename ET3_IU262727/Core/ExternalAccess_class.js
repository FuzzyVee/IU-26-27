/**
 * Acceso HTTP al backend.
 *
 * Envía peticiones POST con `FormData` (controlador + acción) al `index.php`
 * del backend y devuelve la respuesta JSON.
 * @ignore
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
    
        // El backend identifica la entidad por controlador y la operación por action.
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
                url : ExternalAccess.SERVER_URL + '/index.php',
                data : datos,
                // FormData se envía sin transformar (también puede llevar ficheros).
                processData : false,
                contentType : false,
            })
            .done(res => {
                resolve(res);
            })
            .fail(res => {
                // Antes: alert y la promesa nunca se resolvía, así que la
                // búsqueda/acción quedaba colgada ("no carga") para siempre.
                // Ahora se resuelve con un objeto de error que los llamadores
                // ya saben mostrar (SEARCH lanza con este code; los submits
                // comprueban response.ok).
                resolve({
                    ok: false,
                    code: 'ERROR_HTTP_' + res.status,
                    status: res.status,
                    resource: []
                });
            })
    
        });

    }

    /**
     * URL pública de un fichero subido al backend.
     * @param {string} campo Campo de la entidad (foto_persona, file_project...).
     * @param {string} nombre Nombre del fichero.
     * @returns {string} URL completa.
     */
    fileUrl(campo, nombre) {
        return ExternalAccess.SERVER_URL + '/filesuploaded/files_' + campo + '/' + encodeURIComponent(nombre);
    }

}

// Servidor del backend de este despliegue: cambiar solo esta línea por cliente.
ExternalAccess.SERVER_URL = 'http://193.147.87.202/ET2';