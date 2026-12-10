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
 * No modifica index.html ni ningún código existente: solo genera datos.
 * Ejecutar: node generar_indice.js   (o bun generar_indice.js)
 */
const fs = require('fs');
const path = require('path');

const APP = path.join(__dirname, 'app');

/**
 * Recorre `app/` y recoge estructuras, clases y ficheros de tests.
 * @param {string} directorio Directorio a recorrer.
 * @param {Object<string, string>} tests Mapa de ficheros de tests.
 * @param {Object<string, string>} estructuras Mapa de ficheros de estructura.
 * @returns {Array<{nombre: string, archivo: string}>} Clases encontradas.
 */
function buscar(directorio, tests, estructuras) {
    let encontrados = [];
    for (const entrada of fs.readdirSync(directorio, { withFileTypes: true })) {
        const ruta = path.join(directorio, entrada.name);
        const relativa = './app/' + path.relative(APP, ruta).split(path.sep).join('/');

        if (entrada.isDirectory()) {
            encontrados = encontrados.concat(buscar(ruta, tests, estructuras));
        } else if (entrada.name.startsWith('estructura_') && entrada.name.endsWith('.js')) {
            const nombre = entrada.name.slice('estructura_'.length, -'.js'.length);
            estructuras[nombre] = relativa;
        } else if (entrada.name.endsWith('_tests.js')) {
            const nombre = entrada.name.slice(0, -'_tests.js'.length);
            tests[nombre] = relativa;
        } else if (entrada.name.endsWith('_Class.js') && !entrada.name.startsWith('Entity_')) {
            if (entrada.name === 'General_Entity_Class.js') continue;
            const contenido = fs.readFileSync(ruta, 'utf8');
            if (!/\bextends\s+(AbstractEntidad|General_Entity_Class)\b/.test(contenido)) continue;
            const nombre = entrada.name.slice(0, -'_Class.js'.length);
            if (/^[A-Za-z_$][\w$]*$/.test(nombre)) {
                encontrados.push({ nombre: nombre, archivo: relativa });
            }
        }
    }
    return encontrados;
}

const tests = {};
const estructuras = {};
const clases = buscar(APP, tests, estructuras).sort((a, b) => a.nombre.localeCompare(b.nombre));

// Una entidad puede tener estructura, clase o ambas; el menú se construye con
// todas las que aparezcan en el manifest.
const entidades = Array.from(new Set([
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

// manifest JSON (compatible con el formato anterior: array de nombres)
fs.writeFileSync(
    path.join(APP, 'estructura_entidades.json'),
    JSON.stringify(manifest, null, 2) + '\n'
);

// índice JS para carga estática sin fetch
fs.writeFileSync(
    path.join(APP, 'indice_entidades.js'),
    '/* Generado por generar_indice.js — no editar a mano. */\n' +
    'window.INDICE_ENTIDADES = ' + JSON.stringify(manifest, null, 2) + ';\n'
);

console.log('Entidades descubiertas en app/:', entidades.length);
entidades.forEach(n => console.log('  ' + n +
    ' -> estructura: ' + (estructurasOrdenadas[n] || '-') +
    ' | clase: ' + (archivosOrdenados[n] || '-')));
console.log('Ficheros de tests descubiertos:', Object.keys(tests).length);
