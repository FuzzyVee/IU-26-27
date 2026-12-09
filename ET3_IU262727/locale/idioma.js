/**
 * funcion de idioma
 * Si no hay idioma establecido lo establece por defecto
 * crea la cookie del idioma seleccionado
 * carga la variable de traducciones correspondiente al idioma seleccionado
 * recorre todos los elementos buscando un class que exista en las traducciones
 * para aplicar el texto de idioma
 * 
 * @param {String} lang Indicación del idioma mediante dos letras (ES, EN, GA..)
 */
function setLang(lang=''){

    if (lang=='') {
        lang = getCookie('lang') || 'ES';
    }

    if (lang !== 'ES' && lang !== 'EN') {
        lang = 'ES';
    }

    setCookie('lang', lang, 365);
    
    var traduccion;


    switch(lang) {
        case 'ES' : 
            window.traduccion = textos_ES;
            traduccion=textos_ES;
        break;
        case 'EN' :
            window.traduccion = textos_EN;
           traduccion=textos_EN;
        break;
        default:
            window.traduccion = textos_EN;
            traduccion=textos_ES;
        break;
    }

       
   //**Se recorre el array de traducciones buscando coincidencias una por una*/
   for(var clave in traduccion) {

 		var elementos = document.getElementsByClassName(clave);
        var etiquetas =document.getElementsByTagName('label');
        var inputs = document.getElementsByTagName('input');
        var imgs = document.getElementsByTagName('img');
        var options = document.getElementsByTagName('option');

        for (var elem in elementos) {
            elementos[elem].innerHTML = traduccion[clave];
        }

        for (var i = 0; i < etiquetas.length; i++) {
            if (etiquetas[i].htmlFor == clave) {
                etiquetas[i].innerHTML = traduccion[clave];
            }
        }

        for (var i = 0; i < inputs.length; i++) {
            var list = inputs[i].classList;
            for (var j = 0; j < list.length; j++) {
                if (list[j] == clave) {
                    inputs[i].placeholder = traduccion[clave];
                    inputs[i].title = traduccion[clave];
                }            
            }
        }

        for (var i = 0; i < imgs.length; i++) {
            var list = imgs[i].classList;
            for (var j = 0; j < list.length; j++) {
                 if (list[j] == clave) {
                    imgs[i].alt = traduccion[clave]; // texto alternativo si no se ve la imagen
                    imgs[i].title = traduccion[clave]; // texto superpuesto a la imagen al pasar sobre ella
                }
            } 
        } 

        for (var i = 0; i < options.length; i++) { 
            if (options[i].className == clave) {
                options[i].label = traduccion[clave];
            }
        }
	}
}

/**
 * Cambia el idioma, guarda la cookie y recarga la página.
 * @param {string} lang Código de idioma (ES, EN).
 * @returns {void}
 */
function cambiarLang(lang) {

    setCookie('lang',lang,365);
    window.location.reload(true);

}

/**
 * Establece una cookie.
 * @param {string} name Nombre de la cookie.
 * @param {string} value Valor.
 * @param {number} days Días de vigencia.
 * @returns {void}
 */
function setCookie(name, value, days) {

    var expires = "";

    if (days) {
        var date = new Date();
        date.setTime(date.getTime() + (days*24*60*60*1000));
        expires = "; expires=" + date.toUTCString();
    }

    var secure = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = name + "=" + encodeURIComponent(value || "") +
        expires + "; path=/; SameSite=Lax" + secure;
}

/**
 * Lee una cookie por nombre.
 * @param {string} name Nombre de la cookie.
 * @returns {string} Valor de la cookie, o '' si no existe.
 */
function getCookie(name) {

    var nameEQ = name + "=";
    var ca = document.cookie.split(';');

    for(var i=0;i < ca.length;i++) {
        var c = ca[i];
        while (c.charAt(0)==' ') c = c.substring(1,c.length);
        if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length,c.length);
    }

    return "";

}