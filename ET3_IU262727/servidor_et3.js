// Servidor estático mínimo para ET3 (solo Node, sin dependencias externas).
//
// - Sirve la carpeta del proyecto por HTTP.
// - Lista directorios, para que RegistroEntidades pueda descubrir con
//   fetch('./app/') las carpetas que existen ahora mismo.
// - Vigila las carpetas de app/ y regenera el manifiesto al crear o borrar
//   alguna, así el menú se actualiza solo.
//
// Uso: node servidor_et3.js. Puerto: variable PORT, 8000 por defecto.

const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 8000;
const APP_DIR = path.join(ROOT, 'app');

// Tipos MIME que sirve la interfaz.
const MIME = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.md': 'text/markdown; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf'
};

// Convierte una URL en una ruta dentro del proyecto; null si intenta salir.
function rutaSegura(urlPeticion) {
    let limpia;
    try {
        limpia = decodeURIComponent(urlPeticion.split('?')[0].split('#')[0]);
    } catch (error) {
        return null;
    }
    const relativa = limpia.replace(/^\/+/, '');
    const resuelta = path.resolve(ROOT, relativa);
    const raiz = ROOT.toLowerCase();
    const normalizada = resuelta.toLowerCase();
    if (normalizada !== raiz && !normalizada.startsWith(raiz + path.sep)) {
        return null;
    }
    return resuelta;
}

// Listado HTML de un directorio. RegistroEntidades busca enlaces tipo href="nombre/".
function listado(directorio, urlBase) {
    const entradas = fs.readdirSync(directorio, { withFileTypes: true });
    const elementos = entradas.map((entrada) => {
        const sufijo = entrada.isDirectory() ? '/' : '';
        const nombre = entrada.name + sufijo;
        // Enlaces relativos: el navegador los resuelve y el registro los detecta.
        return `<li><a href="${encodeURIComponent(entrada.name)}${sufijo}">${nombre}</a></li>`;
    }).join('\n');
    return `<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8"><title>${urlBase}</title></head>
<body><h1>${urlBase}</h1><ul>${elementos}</ul></body>
</html>`;
}

// Envía un fichero con su tipo MIME. En HEAD no se envía cuerpo.
function servirFichero(destino, req, res) {
    const extension = path.extname(destino).toLowerCase();
    res.writeHead(200, {
        'Content-Type': MIME[extension] || 'application/octet-stream',
        'Cache-Control': 'no-store'
    });
    if (req.method === 'HEAD') {
        res.end();
        return;
    }
    fs.createReadStream(destino)
        .on('error', () => { res.writeHead(500); res.end('Error leyendo el fichero'); })
        .pipe(res);
}

const servidor = http.createServer((req, res) => {
    const destino = rutaSegura(req.url || '/');
    if (!destino) {
        res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Prohibido');
        return;
    }

    fs.stat(destino, (error, datos) => {
        if (error) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('No encontrado');
            return;
        }
        if (datos.isDirectory()) {
            const indice = path.join(destino, 'index.html');
            if (fs.existsSync(indice)) {
                servirFichero(indice, req, res);
                return;
            }
            const urlBase = (req.url || '/').endsWith('/') ? req.url : req.url + '/';
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
            res.end(req.method === 'HEAD' ? '' : listado(destino, urlBase));
            return;
        }
        servirFichero(destino, req, res);
    });
});

// Regenera el manifiesto lanzando generar_indice.js.
function regenerar() {
    const hijo = spawn(process.execPath, [path.join(ROOT, 'generar_indice.js')], {
        stdio: 'inherit'
    });
    hijo.on('error', (error) => {
        console.warn('No se pudo regenerar el manifiesto:', error.message);
    });
}

// Sondeo sencillo de las carpetas de app/: si cambia el conjunto, se regenera.
let carpetasConocidas = null;

// Lista ordenada de carpetas de primer nivel de app/, o null si no se puede leer.
function carpetasDeApp() {
    try {
        return fs.readdirSync(APP_DIR, { withFileTypes: true })
            .filter((entrada) => entrada.isDirectory())
            .map((entrada) => entrada.name)
            .sort()
            .join('|');
    } catch (error) {
        return null;
    }
}

function vigilarCarpetas() {
    const actuales = carpetasDeApp();
    if (actuales === null) return;
    if (carpetasConocidas === null) {
        carpetasConocidas = actuales;
        return;
    }
    if (actuales !== carpetasConocidas) {
        carpetasConocidas = actuales;
        console.log('Cambió la lista de carpetas de app/: regenerando manifiesto...');
        regenerar();
    }
}

servidor.listen(PORT, () => {
    console.log(`Servidor ET3 en http://localhost:${PORT}/`);
    regenerar();
    // Punto de partida para no confundir la primera comprobación con un cambio.
    carpetasConocidas = carpetasDeApp();
    setInterval(vigilarCarpetas, 1000);
});
