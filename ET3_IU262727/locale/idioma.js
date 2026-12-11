/**
 * Normaliza un diccionario de textos aceptando claves con sufijo de idioma.
 *
 * Convención del enunciado: un código de error puede declararse como
 * `codigo-ES` o `codigo-EN`. Para el idioma activo se registra también la
 * clave base (`codigo`) y la variante con sufijo, de modo que cualquier
 * búsqueda existente sigue funcionando.
 *
 * @param {Object<string, string>} textos Diccionario original.
 * @param {string} lang Idioma activo ('ES' o 'EN').
 * @returns {Object<string, string>} Diccionario normalizado.
 * @ignore
 */
function normalizarTraduccion(textos, lang) {
    var normalizado = {};
    var clave;
    var sufijo = new RegExp("[-_](ES|EN)$");

    // Claves base (sin sufijo): siempre disponibles como respaldo.
    for (clave in textos) {
        if (!sufijo.test(clave)) normalizado[clave] = textos[clave];
    }

    // Variantes con sufijo (-ES/-EN o _ES/_EN): las del idioma activo pisan la base.
    for (clave in textos) {
        var coincidencia = sufijo.exec(clave);
        if (!coincidencia) continue;
        if (coincidencia[1] === lang) {
            normalizado[clave.slice(0, -coincidencia[0].length)] = textos[clave];
            normalizado[clave] = textos[clave];
        }
    }

    return normalizado;
}

/**
 * funcion de idioma
 * Si no hay idioma establecido lo establece por defecto
 * crea la cookie del idioma seleccionado
 * carga la variable de traducciones correspondiente al idioma seleccionado
 * recorre todos los elementos buscando un class que exista en las traducciones
 * para aplicar el texto de idioma
 * 
 * @param {String} lang Indicación del idioma mediante dos letras (ES, EN, GA..)
 * @ignore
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
            traduccion = normalizarTraduccion(textos_ES, 'ES');
        break;
        case 'EN' :
            traduccion = normalizarTraduccion(textos_EN, 'EN');
        break;
        default:
            traduccion = normalizarTraduccion(textos_ES, 'ES');
        break;
    }
    window.traduccion = traduccion;

       
   //**Se recorre el array de traducciones buscando coincidencias una por una*/
   // Por cada clave se buscan elementos cuyo class coincida con el código.
   // Las colecciones por etiqueta se consultan UNA vez (antes se pedían por
   // cada clave, y setLang se llama en cada validación: era muy lento).
   var etiquetas = document.getElementsByTagName('label');
   var inputs = document.getElementsByTagName('input');
   var imgs = document.getElementsByTagName('img');
   var options = document.getElementsByTagName('option');
   for(var clave in traduccion) {

 		var elementos = document.getElementsByClassName(clave);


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
 * Establece una cookie.
 * @param {string} name Nombre de la cookie.
 * @param {string} value Valor.
 * @param {number} days Días de vigencia.
 * @returns {void}
 * @ignore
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
 * @ignore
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