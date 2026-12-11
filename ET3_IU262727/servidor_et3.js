/**
 * servidor_et3.js — arranque normal de la interfaz ET3.
 *
 * Sirve esta carpeta por HTTP (sin dependencias: solo la librería estándar
 * de Node) y, mientras está en marcha, mantiene el manifiesto de entidades
 * sincronizado con las carpetas de app/ AUTOMÁTICAMENTE:
 *
 *   - Al arrancar regenera el manifiesto.
 *   - Cada 500 ms comprueba app/ y reescribe el manifiesto solo si cambió.
 *   - Al servir app/indice_entidades.js o app/estructura_entidades.json
 *     genera el contenido en el acto desde el disco, así que el menú de la
 *     página siempre refleja las carpetas que existen en ese momento.
 *
 * Crear o borrar una carpeta en app/ (p. ej. app/area/) hace que su botón
 * aparezca o desaparezca al recargar la página, sin ejecutar ningún
 * generador a mano ni editar index.html. Además, el menú descubre las
 * carpetas en el navegador pidiendo el listado de app/ (este servidor lo
 * sirve, igual que `python -m http.server`), así que el alta/baja también
 * funciona con un servidor estático sin regenerar el manifiesto.
 *
 * Uso:
 *   node servidor_et3.js            (puerto 8000, o el de $PORT)
 *   node servidor_et3.js --port 8765
 *   npm start                       (equivalente, ver package.json)
 *   ./iniciar.sh                    (lanzador directo)
 *
 * Si el puerto pedido esta ocupado, no sale con error: escucha en un
 * puerto libre y imprime la URL real (http://localhost:PUERTO/).
 *
 * Para abrir la página sin servidor sigue valiendo index.html tal cual, y
 * `node generar_indice.js --watch` mantiene el manifiesto en disco.
 */
const fs = require('fs');
const http = require('http');
const path = require('path');

const generadorIndice = require('./generar_indice.js');

const ROOT = __dirname;
const APP = path.join(ROOT, 'app');

const argPuerto = process.argv.indexOf('--port');
const PUERTO = argPuerto !== -1 && process.argv[argPuerto + 1]
    ? Number(process.argv[argPuerto + 1])
    : (Number(process.env.PORT) || 8000);

const TIPOS = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.md': 'text/plain; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.eot': 'application/vnd.ms-fontobject'
};

let ultimoJson = null;
let entidadesAnteriores = [];

/**
 * Reconstruye el manifiesto desde las carpetas actuales de app/ y lo
 * escribe en disco solo si cambió. Devuelve el manifest construido.
 * @returns {Object|null} Manifest actual o null si hubo un error.
 */
function sincronizarManifest() {
    try {
        const construido = generadorIndice.construirManifest();
        const json = generadorIndice.manifestAJson(construido.manifest);
        if (json !== ultimoJson) {
            const altas = construido.entidades.filter(n => !entidadesAnteriores.includes(n));
            const bajas = entidadesAnteriores.filter(n => !construido.entidades.includes(n));
            ultimoJson = generadorIndice.escribirManifest(construido);
            entidadesAnteriores = construido.entidades;
            console.log('[servidor] indice actualizado: ' + construido.entidades.length + ' entidades' +
                (altas.length ? ' | aparecen: ' + altas.join(', ') : '') +
                (bajas.length ? ' | desaparecen: ' + bajas.join(', ') : ''));
        }
        return construido.manifest;
    } catch (error) {
        console.error('[servidor] no se pudo regenerar el indice:', error.message);
        return null;
    }
}

/**
 * Responde el manifiesto recién generado para las rutas del indice.
 * @param {string} ruta URL pedida.
 * @param {import('http').ServerResponse} res Respuesta HTTP.
 * @returns {boolean} true si la ruta era del manifiesto y ya se respondió.
 */
function servirManifest(ruta, res) {
    const esJs = ruta === '/app/indice_entidades.js';
    const esJson = ruta === '/app/estructura_entidades.json';
    if (!esJs && !esJson) return false;

    const manifest = sincronizarManifest();
    if (!manifest) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('No se pudo regenerar el indice de entidades');
        return true;
    }
    const json = generadorIndice.manifestAJson(manifest);
    const cuerpo = esJs
        ? '/* Generado por generar_indice.js — no editar a mano. */\n' +
          'window.INDICE_ENTIDADES = ' + json.replace(/\n$/, '') + ';\n'
        : json;
    res.writeHead(200, {
        'Content-Type': (esJs ? TIPOS['.js'] : TIPOS['.json']),
        'Cache-Control': 'no-store'
    });
    res.end(cuerpo);
    return true;
}

const servidor = http.createServer((req, res) => {
    let ruta;
    try {
        ruta = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    } catch (error) {
        res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('URL no valida');
        return;
    }

    // Acepta tambien la URL habitual con prefijo de carpeta
    // (/ET3_IU262727/...) para que funcione igual que con el servidor
    // estatico usado hasta ahora (python -m http.server desde la raiz).
    const prefijo = '/' + path.basename(ROOT) + '/';
    if (ruta.startsWith(prefijo)) ruta = '/' + ruta.slice(prefijo.length);

    if (req.method === 'GET' && servirManifest(ruta, res)) return;

    // Listado de app/: RegistroEntidades lo usa en el navegador para
    // descubrir las carpetas que existen ahora mismo (alta/baja automaticas
    // incluso con un manifiesto aun sin regenerar).
    if (ruta === '/app' || ruta === '/app/') {
        fs.readdir(APP, { withFileTypes: true }, (error, entradas) => {
            if (error) {
                res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end('No encontrado: ' + ruta);
                return;
            }
            const elementos = entradas
                .sort((a, b) => a.name.localeCompare(b.name))
                .map((entrada) => {
                    const sufijo = entrada.isDirectory() ? '/' : '';
                    return '<li><a href="' + encodeURIComponent(entrada.name) + sufijo + '">' +
                        entrada.name + sufijo + '</a></li>';
                })
                .join('\n');
            res.writeHead(200, {
                'Content-Type': 'text/html; charset=utf-8',
                'Cache-Control': 'no-store'
            });
            res.end('<!DOCTYPE html>\n<html><head><meta charset="utf-8">' +
                '<title>app/</title></head><body><ul>\n' + elementos + '\n</ul></body></html>\n');
        });
        return;
    }

    const relativa = ruta === '/' ? '/index.html' : ruta;
    const destino = path.normalize(path.join(ROOT, '.' + relativa));
    if (destino !== ROOT && !destino.startsWith(ROOT + path.sep)) {
        res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Fuera de la carpeta ET3');
        return;
    }

    fs.stat(destino, (error, stats) => {
        if (error || !stats.isFile()) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('No encontrado: ' + ruta);
            return;
        }
        const tipo = TIPOS[path.extname(destino).toLowerCase()] || 'application/octet-stream';
        res.writeHead(200, { 'Content-Type': tipo, 'Cache-Control': 'no-cache' });
        if (req.method === 'HEAD') { res.end(); return; }
        fs.createReadStream(destino).pipe(res);
    });
});

let puertoReintentado = false;
servidor.on('error', (error) => {
    if (error.code === 'EADDRINUSE' && !puertoReintentado) {
        // El puerto pedido esta ocupado (p. ej. otro servidor ya en marcha):
        // en vez de salir, se escucha en un puerto libre y se imprime la URL.
        puertoReintentado = true;
        console.error('El puerto ' + PUERTO + ' ya esta en uso; usando un puerto libre...');
        servidor.listen(0, alEscuchar);
        return;
    }
    console.error(error);
    process.exit(1);
});

// Arranque: manifiesto al dia y vigilancia permanente mientras sirve.
sincronizarManifest();
setInterval(sincronizarManifest, 500);

function alEscuchar() {
    const puertoReal = servidor.address().port;
    console.log('ET3 en http://localhost:' + puertoReal + '/');
    console.log('El manifiesto de entidades se sincroniza solo con las carpetas de app/ ' +
        '(crear o borrar una carpeta actualiza el menu al recargar, sin ejecutar nada a mano).');
}

servidor.listen(PUERTO, alEscuchar);
