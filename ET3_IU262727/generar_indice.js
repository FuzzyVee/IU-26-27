/**
 * generar_indice.js — descubre automáticamente las entidades de app/.
 *
 * Cada entidad vive repartida en dos ficheros:
 *   - app/<entidad>/estructura_<entidad>.js  (definición de la estructura)
 *   - app/<entidad>/<entidad>_Class.js       (clase que extiende la base)
 *
 * Recorre app/ y escribe:
 *   - app/estructura_entidades.json  (manifest de datos)
 *   - app/indice_entidades.js        (índice cargable como <script> en file://)
 *
 * También descubre los *_tests.js para que RegistroEntidades los cargue junto a
 * su clase (el botón TEST los necesita).
 *
 * El menú se construye a partir de este manifest: ningún fichero de entidad
 * tiene que registrarse a mano.
 *
 * La sola existencia de una carpeta de primer nivel en app/ ya genera su
 * botón en el menú, aunque la carpeta esté vacía (sin estructura ni clase):
 * aparecerá en `entidades` sin entradas en `estructuras` ni `archivos`, y al
 * pulsarlo no pasará nada útil hasta que se añadan esos ficheros.
 *
 * AUTOMÁTICO (sin pasos manuales): el navegador no puede listar las carpetas
 * de app/, así que el manifest es un fichero generado. Con --watch el
 * generador vigila app/ y lo regenera solo cada vez que una carpeta se
 * crea o se borra (o cambia un fichero de entidad): su botón aparece o
 * desaparece en el menú al recargar la página, sin tocar nada más.
 *   node generar_indice.js --watch   (modo continuo, para desarrollar)
 *   node generar_indice.js           (una sola pasada; también vale)
 *
 * No modifica index.html ni ningún código existente: solo genera datos.
 * Ejecutar: node generar_indice.js [--watch]   (o bun generar_indice.js)
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const APP = path.join(__dirname, 'app');
const SALIDA_JSON = path.join(APP, 'estructura_entidades.json');
const SALIDA_JS = path.join(APP, 'indice_entidades.js');

/**
 * Recorre `app/` y recoge estructuras, clases y ficheros de tests.
 * @param {string} directorio Directorio a recorrer.
 * @param {Object<string, string>} tests Mapa de ficheros de tests.
 * @param {Object<string, string>} estructuras Mapa de ficheros de estructura.
 * @param {string[]} carpetas Nombres de las carpetas de primer nivel de app/.
 * @param {boolean} [esRaiz] true solo al recorrer app/ directamente.
 * @returns {Array<{nombre: string, archivo: string}>} Clases encontradas.
 */
function buscar(directorio, tests, estructuras, carpetas, esRaiz) {
    let encontrados = [];
    let entradas;
    try {
        entradas = fs.readdirSync(directorio, { withFileTypes: true });
    } catch (error) {
        // La carpeta se borró mientras se escaneaba (p. ej. en modo --watch).
        if (error.code === 'ENOENT') return encontrados;
        throw error;
    }
    for (const entrada of entradas) {
        const ruta = path.join(directorio, entrada.name);
        const relativa = './app/' + path.relative(APP, ruta).split(path.sep).join('/');

        if (entrada.isDirectory()) {
            // Una carpeta en app/ basta para que exista el botón de la entidad,
            // aunque esté vacía (sin estructura_*.js ni *_Class.js).
            if (esRaiz && /^[A-Za-z_$][\w$]*$/.test(entrada.name)) {
                carpetas.push(entrada.name);
            }
            encontrados = encontrados.concat(buscar(ruta, tests, estructuras, carpetas, false));
        } else if (entrada.name.startsWith('estructura_') && entrada.name.endsWith('.js')) {
            const nombre = entrada.name.slice('estructura_'.length, -'.js'.length);
            estructuras[nombre] = relativa;
        } else if (entrada.name.endsWith('_tests.js')) {
            const nombre = entrada.name.slice(0, -'_tests.js'.length);
            tests[nombre] = relativa;
        } else if (entrada.name.endsWith('_Class.js') && !entrada.name.startsWith('Entity_')) {
            if (entrada.name === 'General_Entity_Class.js') continue;
            let contenido;
            try {
                contenido = fs.readFileSync(ruta, 'utf8');
            } catch (error) {
                if (error.code === 'ENOENT') continue;
                throw error;
            }
            if (!/\bextends\s+(AbstractEntidad|General_Entity_Class)\b/.test(contenido)) continue;
            const nombre = entrada.name.slice(0, -'_Class.js'.length);
            if (/^[A-Za-z_$][\w$]*$/.test(nombre)) {
                encontrados.push({ nombre: nombre, archivo: relativa });
            }
        }
    }
    return encontrados;
}

/**
 * Revisa un objeto estructura ya evaluado: campo entity y, por atributo,
 * los elementos obligatorios de html/db/rules. Cada problema es un aviso.
 * @param {string} nombre Nombre esperado de la entidad (el de la carpeta/fichero).
 * @param {*} estructura Objeto estructura evaluado del fichero.
 * @param {string[]} avisos Avisos acumulados (se muta).
 * @param {string} origen Ruta del fichero, para el mensaje.
 * @returns {void}
 */
function validarObjetoEstructura(nombre, estructura, avisos, origen) {
    if (!estructura || typeof estructura !== 'object') return;
    if (!estructura.entity) {
        avisos.push(`${nombre}: falta el campo entity: "${nombre}" en ${origen}.`);
    } else if (estructura.entity !== nombre) {
        avisos.push(`${nombre}: la estructura esta mal nombrada, su entity es "${estructura.entity}" ` +
            `y deberia ser "${nombre}" (const estructura_${nombre}).`);
    }
    Object.entries(estructura.attributes || {}).forEach(([attr, def]) => {
        const atributo = def || {};
        const html = atributo.html || {};
        const db = atributo.db || {};
        const validaciones = (atributo.rules && atributo.rules.validations) || {};
        const prefijo = `${nombre}.${attr}`;
        if (!atributo.html) {
            avisos.push(`${prefijo}: falta el bloque html (tag, type/options segun el control) en ${origen}.`);
        } else {
            const tag = String(html.tag || '').toLowerCase();
            if (!html.tag) avisos.push(`${prefijo}: falta html.tag en ${origen}.`);
            if (tag === 'input' && !html.type) avisos.push(`${prefijo}: falta html.type en un input en ${origen}.`);
            const esFk = db.is_fk === true || atributo.is_fk === true || Boolean(db.reference_entity || atributo.reference_entity);
            if (tag === 'select' && !esFk && !Array.isArray(html.options)) {
                avisos.push(`${prefijo}: falta html.options en un select que no es clave foranea en ${origen}.`);
            }
            if (tag === 'textarea' && (html.rows === undefined || html.columns === undefined)) {
                avisos.push(`${prefijo}: faltan html.rows/html.columns en un textarea en ${origen}.`);
            }
        }
        if (!atributo.db || !Array.isArray(db.type)) {
            avisos.push(`${prefijo}: falta db.type (p. ej. ["string"], ["int"], ["date"]) en ${origen}.`);
        }
        if (!atributo.rules || !validaciones || Object.keys(validaciones).length === 0) {
            avisos.push(`${prefijo}: falta rules.validations (al menos una accion ADD/EDIT/SEARCH) en ${origen}.`);
        }
    });
}

/**
 * Avisa si el nombre de la estructura de una clase puede estar mal puesto:
 * el `const estructura_<x>` del fichero y el `super(estructura_<x>)` de la
 * clase deben llamarse estructura_<entidad>. Tambien revisa los elementos
 * html/db/rules de cada atributo evaluando la estructura en una sandbox.
 * @param {Object<string,string>} estructuras Mapa nombre -> ruta relativa.
 * @param {Object<string,string>} archivos Mapa nombre -> ruta de clase.
 * @returns {string[]} Avisos encontrados.
 */
function validarNombresYEstructura(estructuras, archivos) {
    const avisos = [];
    Object.entries(estructuras).forEach(([nombre, rutaRelativa]) => {
        const esperado = 'estructura_' + nombre;
        let texto;
        try {
            texto = fs.readFileSync(path.join(__dirname, rutaRelativa), 'utf8');
        } catch (error) {
            return;
        }
        const match = texto.match(/^[ \t]*const\s+(estructura_[A-Za-z_$][\w$]*)\s*=/m);
        if (!match) {
            avisos.push(`${nombre}: no se declara const ${esperado} en ${rutaRelativa} ` +
                `(nombre de estructura mal puesto o ausente).`);
            return;
        }
        if (match[1] !== esperado) {
            avisos.push(`${nombre}: la estructura esta mal nombrada, se declara ${match[1]} ` +
                `y deberia ser ${esperado} en ${rutaRelativa}.`);
        }
        try {
            const sandbox = {};
            const codigo = texto.replace(
                /^[ \t]*const\s+(estructura_[A-Za-z_$][\w$]*)\s*=/m,
                'globalThis.$1 =');
            vm.runInNewContext(codigo, sandbox, { filename: rutaRelativa });
            validarObjetoEstructura(nombre, sandbox[match[1]], avisos, rutaRelativa);
        } catch (error) {
            avisos.push(`${nombre}: no se pudo evaluar ${rutaRelativa} para revisar su html/db/rules (${error.message}).`);
        }
    });
    Object.entries(archivos).forEach(([nombre, rutaRelativa]) => {
        let texto;
        try {
            texto = fs.readFileSync(path.join(__dirname, rutaRelativa), 'utf8');
        } catch (error) {
            return;
        }
        const esperado = 'estructura_' + nombre;
        const match = texto.match(/\bsuper\s*\(\s*([A-Za-z_$][\w$]*)/);
        if (!match) {
            avisos.push(`${nombre}: su clase no llama super(${esperado}, ...) en ${rutaRelativa}; ` +
                `no se puede comprobar el nombre de la estructura.`);
        } else if (match[1] !== esperado) {
            avisos.push(`${nombre}: la clase usa super(${match[1]}...) y deberia ser ` +
                `super(${esperado}...) (nombre de estructura mal puesto) en ${rutaRelativa}.`);
        }
    });
    return avisos;
}

/**
 * Escanea app/ y construye el manifest en memoria (sin escribir nada).
 * @returns {Object} Manifest con entidades, estructuras, archivos y tests.
 */
function construirManifest() {
    const tests = {};
    const estructuras = {};
    const carpetas = [];
    const clases = buscar(APP, tests, estructuras, carpetas, true)
        .sort((a, b) => a.nombre.localeCompare(b.nombre));

    // Una entidad puede tener estructura, clase o ambas; el menú se construye con
    // todas las que aparezcan en el manifest. También cuenta la sola carpeta:
    // una carpeta vacía en app/ genera su botón aunque no funcione todavía.
    // Y al revés: si la carpeta ya no existe, tampoco aparece aquí.
    const entidades = Array.from(new Set([
        ...carpetas,
        ...clases.map(c => c.nombre),
        ...Object.keys(estructuras)
    ])).sort();

    const archivos = {};
    clases.forEach(c => { archivos[c.nombre] = c.archivo; });

    const estructurasOrdenadas = {};
    Object.keys(estructuras).sort().forEach(k => { estructurasOrdenadas[k] = estructuras[k]; });
    const archivosOrdenados = {};
    Object.keys(archivos).sort().forEach(k => { archivosOrdenados[k] = archivos[k]; });

    const manifest = {
        entidades: entidades,
        estructuras: estructurasOrdenadas,
        archivos: archivosOrdenados
    };
    if (Object.keys(tests).length > 0) manifest.tests = tests;

    const avisos = validarNombresYEstructura(estructurasOrdenadas, archivosOrdenados);
    return { manifest, entidades, estructurasOrdenadas, archivosOrdenados, tests, avisos };
}

/**
 * Serializa un manifest a su texto JSON (el mismo de ambos ficheros).
 * @param {Object} manifest Manifest de construirManifest().
 * @returns {string} Texto JSON con salto de linea final.
 */
function manifestAJson(manifest) {
    return JSON.stringify(manifest, null, 2) + '\n';
}

/** Escribe el manifest en estructura_entidades.json e indice_entidades.js. */
function escribirManifest(construido) {
    const json = manifestAJson(construido.manifest);
    fs.writeFileSync(SALIDA_JSON, json);
    fs.writeFileSync(
        SALIDA_JS,
        '/* Generado por generar_indice.js — no editar a mano. */\n' +
        'window.INDICE_ENTIDADES = ' + json.replace(/\n$/, '') + ';\n'
    );
    return json;
}

function resumen(construido) {
    console.log('Entidades descubiertas en app/:', construido.entidades.length);
    construido.entidades.forEach(n => console.log('  ' + n +
        ' -> estructura: ' + (construido.estructurasOrdenadas[n] || '-') +
        ' | clase: ' + (construido.archivosOrdenados[n] || '-') +
        ((!construido.estructurasOrdenadas[n] && !construido.archivosOrdenados[n]) ? ' (solo carpeta)' : '')));
    console.log('Ficheros de tests descubiertos:', Object.keys(construido.tests).length);
    if (construido.avisos && construido.avisos.length > 0) {
        console.error(`Avisos de estructura (${construido.avisos.length}):`);
        construido.avisos.forEach((aviso) => console.error('  AVISO: ' + aviso));
    }
}

let ultimoJson = null;
let entidadesAnteriores = [];
let ultimosAvisos = null;

/**
 * Reconstruye el manifest y lo escribe solo si cambió respecto a la última
 * vez. En modo --watch esto es lo que hace el alta/baja automático: al
 * crear una carpeta aparece su nombre y al borrarla desaparece.
 * @param {boolean} [detallado] true para imprimir el resumen completo.
 * @returns {boolean} true si se escribió un manifest nuevo.
 */
function regenerarSiCambia(detallado) {
    try {
        const construido = construirManifest();
        const json = manifestAJson(construido.manifest);
        const avisos = construido.avisos || [];
        const avisosKey = JSON.stringify(avisos);
        const avisosCambiaron = avisosKey !== ultimosAvisos;

        let cambioManifest = false;
        if (json !== ultimoJson) {
            cambioManifest = true;
            const altas = construido.entidades.filter(n => !entidadesAnteriores.includes(n));
            const bajas = entidadesAnteriores.filter(n => !construido.entidades.includes(n));
            ultimoJson = escribirManifest(construido);
            entidadesAnteriores = construido.entidades;
            if (detallado) {
                resumen(construido);
            } else {
                console.log('[watch] indice actualizado: ' + construido.entidades.length + ' entidades' +
                    (altas.length ? ' | aparecen: ' + altas.join(', ') : '') +
                    (bajas.length ? ' | desaparecen: ' + bajas.join(', ') : ''));
            }
        }

        // Los avisos se imprimen aunque el manifiesto no cambie (p. ej. el
        // nombre de la estructura mal puesto no altera el manifest).
        if (avisosCambiaron) {
            ultimosAvisos = avisosKey;
            if (!detallado) {
                avisos.forEach((aviso) => console.error('  AVISO: ' + aviso));
            }
            return true;
        }
        return cambioManifest;
    } catch (error) {
        // En modo --watch no se sale: se reintenta en la siguiente pasada.
        console.error('[generar_indice] ', error.message);
        return false;
    }
}

// Reutilizable desde servidor_et3.js (arranque normal de la app): al
// requerirlo no se ejecuta nada de la CLI, solo se exportan las funciones.
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { construirManifest, escribirManifest, manifestAJson };
}

const esEjecucionPrincipal = typeof process !== 'undefined' && process.argv[1] &&
    path.resolve(process.argv[1]) === __filename;
if (esEjecucionPrincipal) {
    const enWatch = process.argv.includes('--watch');
    regenerarSiCambia(true);

    if (enWatch) {
        console.log('Vigilando app/: al crear o borrar una carpeta en app/ su botón ' +
            'aparece o desaparece solo en el manifiesto (recarga la pagina para verlo en el menu). Ctrl+C para parar.');
        // Sondeo cada 500 ms: funciona igual en file:// y en sistemas de ficheros
        // donde fs.watch no avisa de los cambios. Solo se escribe si el
        // manifest cambia de verdad.
        setInterval(() => regenerarSiCambia(false), 500);
    }
}
