/**
 * generar_indice.js — descubre automáticamente las clases de entidad en app/.
 *
 * Busca app/** / *_Class.js (excluyendo los helpers Entity_*.js), deriva el
 * nombre de la entidad del nombre del fichero y escribe:
 *   - app/estructura_entidades.json  (manifest de datos)
 *   - app/indice_entidades.js        (índice cargable como <script> en file://)
 *
 * No modifica index.html ni ningún código existente: solo genera datos.
 * Ejecutar: bun generar_indice.js   (o node generar_indice.js)
 */
const fs = require('fs');
const path = require('path');

const APP = path.join(__dirname, 'app');

function buscar(directorio) {
    let encontrados = [];
    for (const entrada of fs.readdirSync(directorio, { withFileTypes: true })) {
        const ruta = path.join(directorio, entrada.name);
        if (entrada.isDirectory()) {
            encontrados = encontrados.concat(buscar(ruta));
        } else if (entrada.name.endsWith('_Class.js') && !entrada.name.startsWith('Entity_')) {
            const nombre = entrada.name.slice(0, -'_Class.js'.length);
            // Solo entidades concretas: extender AbstractEntidad o General_Entity_Class,
            // pero NO incluir la propia base General_Entity_Class ni otros helpers.
            const contenido = fs.readFileSync(ruta, 'utf8');
            if (entrada.name === 'General_Entity_Class.js') continue;
            if (!/\bextends\s+(AbstractEntidad|General_Entity_Class)\b/.test(contenido)) continue;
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

const clases = buscar(APP).sort((a, b) => a.nombre.localeCompare(b.nombre));
const entidades = clases.map(c => c.nombre);
const archivos = {};
clases.forEach(c => { archivos[c.nombre] = c.archivo; });

// manifest JSON (compatible con el formato anterior: array de nombres)
fs.writeFileSync(
    path.join(APP, 'estructura_entidades.json'),
    JSON.stringify({ entidades: entidades, archivos: archivos }, null, 2) + '\n'
);

// índice JS para carga estática sin fetch
fs.writeFileSync(
    path.join(APP, 'indice_entidades.js'),
    '/* Generado por generar_indice.js — no editar a mano. */\n' +
    'window.INDICE_ENTIDADES = ' + JSON.stringify({ entidades: entidades, archivos: archivos }, null, 2) + ';\n'
);

console.log('Entidades descubiertas en app/:', entidades.length);
entidades.forEach(n => console.log('  ' + n + ' -> ' + archivos[n]));
