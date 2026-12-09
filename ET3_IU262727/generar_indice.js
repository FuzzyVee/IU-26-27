/**
 * generar_indice.js — descubre automáticamente las clases de entidad en app/.
 *
 * Busca app/** / *_Class.js (excluyendo los helpers Entity_*.js), deriva el
 * nombre de la entidad del nombre del fichero y escribe:
 *   - app/estructura_entidades.json  (manifest de datos)
 *   - app/indice_entidades.js        (índice cargable como <script> en file://)
 *
 * También descubre los ficheros *_tests.js para que RegistroEntidades los
 * cargue junto a su clase (el botón TEST los necesita).
 *
 * No modifica index.html ni ningún código existente: solo genera datos.
 * Ejecutar: bun generar_indice.js   (o node generar_indice.js)
 */
const fs = require('fs');
const path = require('path');

const APP = path.join(__dirname, 'app');

/**
 * Recorre `app/` y recoge las clases de entidad y los ficheros de tests.
 * @param {string} directorio Directorio a recorrer.
 * @param {Object<string, string>} tests Mapa donde se acumulan los ficheros de tests.
 * @returns {Array<{nombre: string, archivo: string}>} Clases encontradas.
 */
function buscar(directorio, tests) {
    let encontrados = [];
    for (const entrada of fs.readdirSync(directorio, { withFileTypes: true })) {
        const ruta = path.join(directorio, entrada.name);
        if (entrada.isDirectory()) {
            encontrados = encontrados.concat(buscar(ruta, tests));
        } else if (entrada.name.endsWith('_tests.js')) {
            const nombreTest = entrada.name.slice(0, -'_tests.js'.length);
            tests[nombreTest] = './app/' + path.relative(APP, ruta).split(path.sep).join('/');
        } else if (entrada.name.endsWith('_Class.js') && !entrada.name.startsWith('Entity_')) {
            const nombre = entrada.name.slice(0, -'_Class.js'.length);
            // Entidades concretas: o extienden la base, o se registran desde una
            // estructura oficial con RegistroEntidades.registrarEstructura.
            const contenido = fs.readFileSync(ruta, 'utf8');
            if (entrada.name === 'General_Entity_Class.js') continue;
            const declaraClase = /\bextends\s+(AbstractEntidad|General_Entity_Class)\b/.test(contenido);
            const registraEstructura = /RegistroEntidades\.registrarEstructura\s*\(/.test(contenido);
            if (!declaraClase && !registraEstructura) continue;
            if (/^[A-Za-z_$][\w$]*$/.test(nombre)) {
                encontrados.push({
                    nombre: nombre,
                    archivo: './app/' + path.relative(APP, ruta).split(path.sep).join('/')
                });
            }
        }
    }
    return encontrados;
}

const tests = {};
const clases = buscar(APP, tests).sort((a, b) => a.nombre.localeCompare(b.nombre));
const entidades = clases.map(c => c.nombre);
const archivos = {};
clases.forEach(c => { archivos[c.nombre] = c.archivo; });

const manifest = { entidades: entidades, archivos: archivos };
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
entidades.forEach(n => console.log('  ' + n + ' -> ' + archivos[n]));
console.log('Ficheros de tests descubiertos:', Object.keys(tests).length);
