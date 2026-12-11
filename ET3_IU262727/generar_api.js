/**
 * generar_api.js — construye API.html a partir de los comentarios JSDoc del código.
 *
 * Recorre todos los .js del proyecto (menos Documentation/ y este generador),
 * extrae cada bloque JSDoc con su símbolo, parámetros y valor de retorno, y
 * escribe una página API.html autocontenida con:
 *
 *   - Cómo definir una entidad nueva y qué es cada pieza.
 *   - El formato de estructura de entidad (entity/attributes/html/db/rules).
 *   - La referencia completa por fichero: clases, funciones y métodos.
 *
 * Ejecutar:
 *   node generar_api.js            Solo las 7 entidades originales.
 *   node generar_api.js --todas    Todas las entidades con documentación JSDoc.
 */
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const SALIDA = path.join(ROOT, 'API.html');
const SKIP_DIRS = new Set(['Documentation', 'node_modules', '.git']);
const SKIP_FILES = new Set(['generar_api.js', 'generar_indice.js', 'indice_entidades.js']);

// --todas incluye cualquier entidad documentada, no solo las 7 originales.
const ARGS = process.argv.slice(2);
const INCLUIR_TODAS = ARGS.includes('--todas');

/**
 * Recorre el proyecto y devuelve las rutas de los .js a documentar.
 * @param {string} dir Directorio a recorrer.
 * @param {Array<string>} [out] Acumulador de rutas.
 * @returns {Array<string>} Rutas encontradas.
 */
function recorrer(dir, out = []) {
    for (const entrada of fs.readdirSync(dir, { withFileTypes: true })) {
        const ruta = path.join(dir, entrada.name);
        if (entrada.isDirectory()) {
            // Las carpetas de copia/backup no forman parte de la API.
            if (!SKIP_DIRS.has(entrada.name) && !/\.(old|bak|orig)$/i.test(entrada.name)) {
                recorrer(ruta, out);
            }
        } else if (entrada.name.endsWith('.js') && !SKIP_FILES.has(entrada.name)) {
            out.push(ruta);
        }
    }
    return out;
}

/**
 * Entidades originales de la interfaz. La API solo detalla estas; el resto de
 * entidades del backend se documenta en el sitio de JSDoc.
 * @type {Set<string>}
 */
const ENTIDADES_ORIGINALES = new Set([
    'persona',
    'usuario',
    'rol',
    'accion',
    'funcionalidad',
    'funcionalidad_accion',
    'rolaccionfuncionalidad'
]);

/**
 * Devuelve la entidad a la que pertenece un fichero de su carpeta, o null.
 * @param {string} relativo Ruta relativa al proyecto.
 * @returns {string|null} Nombre de la entidad.
 */
function entidadDeFichero(relativo) {
    const m = relativo.match(/^app\/([^/]+)\/(?:estructura_\1|\1_Class|\1_tests)\.js$/);
    return m ? m[1] : null;
}

/**
 * Quita la decoración de un bloque JSDoc.
 * @param {Array<string>} bloque Líneas del bloque, incluidos / ** y * /.
 * @returns {Array<string>} Líneas limpias.
 */
function limpiarBloque(bloque) {
    return bloque.map((linea, i) => {
        let l = linea.replace(/^\s*\/\*\*\s?/, '').replace(/\*\/\s*$/, '');
        l = l.replace(/^\s*\*\s?/, '');
        return l;
    });
}

/**
 * Parsea un bloque JSDoc en descripción + etiquetas.
 * @param {Array<string>} bloque Líneas del bloque.
 * @returns {Object} Entrada con descripcion, params, returns, tags...
 */
function parsearBloque(bloque) {
    const lineas = limpiarBloque(bloque);
    const entrada = {
        descripcion: [],
        params: [],
        returns: null,
        typedef: null,
        propiedades: [],
        ejemplo: null,
        tipo: '',
        esClase: false,
        extiende: null,
        ignorar: false,
        etiqueta: null
    };
    let leyendoEjemplo = false;
    let ultimo = null;
    for (const linea of lineas) {
        const m = linea.match(/^\s*@(\w+)\s*(.*)$/);
        if (!m) {
            if (leyendoEjemplo) entrada.ejemplo.push(linea);
            else if (ultimo) ultimo.descripcion = (ultimo.descripcion + ' ' + linea.trim()).trim();
            else entrada.descripcion.push(linea);
            continue;
        }
        leyendoEjemplo = false;
        ultimo = null;
        const tag = m[1];
        const resto = m[2].trim();
        if (tag === 'param') {
            const p = resto.match(/^\{([^}]*)\}\s*(\[[^\]]*\]|\S+)\s*(.*)$/);
            if (p) {
                const param = {
                    tipo: p[1],
                    nombre: p[2].replace(/^\[|\]$/g, ''),
                    descripcion: p[3] || '',
                    opcional: p[2].startsWith('[')
                };
                entrada.params.push(param);
                ultimo = param;
            } else {
                const param = { tipo: '', nombre: resto, descripcion: '', opcional: false };
                entrada.params.push(param);
                ultimo = param;
            }
        } else if (tag === 'returns' || tag === 'return') {
            const r = resto.match(/^\{([^}]*)\}\s*(.*)$/);
            entrada.returns = r ? { tipo: r[1], descripcion: r[2] } : { tipo: '', descripcion: resto };
            ultimo = entrada.returns;
        } else if (tag === 'typedef') {
            const t = resto.match(/^\{([^}]*)\}\s*(\S+)/);
            entrada.typedef = t ? { tipo: t[1], nombre: t[2] } : { tipo: '', nombre: resto };
        } else if (tag === 'property') {
            const p = resto.match(/^\{([^}]*)\}\s*(\[[^\]]*\]|\S+)\s*(.*)$/);
            if (p) {
                const prop = { tipo: p[1], nombre: p[2].replace(/^\[|\]$/g, ''), descripcion: p[3] || '' };
                entrada.propiedades.push(prop);
                ultimo = prop;
            }
        } else if (tag === 'type') {
            entrada.tipo = resto;
        } else if (tag === 'class') {
            entrada.esClase = true;
        } else if (tag === 'extends') {
            entrada.extiende = resto;
        } else if (tag === 'ignore') {
            entrada.ignorar = true;
        } else if (tag === 'example') {
            entrada.ejemplo = [resto];
            leyendoEjemplo = true;
        } else if (tag === 'memberof') {
            entrada.etiqueta = resto;
        }
    }
    const esDeclaracion = entrada.typedef || entrada.esClase ||
        entrada.descripcion.some((l) => l.trim());
    return esDeclaracion ? entrada : null;
}

/**
 * Deduce el símbolo documentado mirando la primera línea de código siguiente.
 * @param {Array<string>} lineas Líneas del fichero.
 * @param {number} desde Índice desde el que mirar.
 * @returns {{nombre: string, tipo: string}} Símbolo y tipo.
 */
function symboloSiguiente(lineas, desde) {
    for (let i = desde; i < Math.min(lineas.length, desde + 10); i++) {
        const l = lineas[i].trim();
        if (!l || l.startsWith('//') || l.startsWith('*') || l.startsWith('/*')) continue;
        let m;
        if ((m = l.match(/^class\s+([A-Za-z_$][\w$]*)/))) return { nombre: m[1], tipo: 'Clase' };
        if ((m = l.match(/^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)/))) return { nombre: m[1], tipo: 'Función' };
        if ((m = l.match(/^([A-Za-z_$][\w$]*)\.prototype\.([A-Za-z_$][\w$]*)/))) return { nombre: `${m[1]}.${m[2]}`, tipo: 'Método' };
        if ((m = l.match(/^(?:static\s+|async\s+|get\s+|set\s+)*([A-Za-z_$][\w$]*)\s*\(/))) {
            return { nombre: m[1] === 'constructor' ? 'constructor' : m[1], tipo: 'Método' };
        }
        if ((m = l.match(/^(?:const|let|var)\s+([A-Za-z_$][\w$]*)/))) return { nombre: m[1], tipo: 'Constante' };
        break;
    }
    return { nombre: '', tipo: 'Documentación' };
}

/**
 * Extrae las entradas JSDoc de un fichero.
 * @param {string} fichero Ruta del fichero.
 * @returns {Array<Object>} Entradas documentadas.
 */
function parsearFichero(fichero) {
    const lineas = fs.readFileSync(fichero, 'utf8').split(/\r?\n/);
    const entradas = [];
    let i = 0;
    while (i < lineas.length) {
        if (!lineas[i].trim().startsWith('/**')) { i++; continue; }
        const bloque = [];
        while (i < lineas.length) {
            bloque.push(lineas[i]);
            if (lineas[i].includes('*/')) { i++; break; }
            i++;
        }
        const entrada = parsearBloque(bloque);
        if (!entrada) continue;
        const simbolo = entrada.typedef
            ? { nombre: entrada.typedef.nombre, tipo: 'Tipo' }
            : entrada.esClase
                ? { nombre: symboloSiguiente(lineas, i).nombre, tipo: 'Clase' }
                : symboloSiguiente(lineas, i);
        entrada.nombre = simbolo.nombre;
        entrada.tipoSimbolo = simbolo.tipo;
        entradas.push(entrada);
    }
    return entradas;
}

/**
 * Escapa texto para incrustarlo en HTML.
 * @param {string} texto Texto original.
 * @returns {string} Texto escapado.
 */
function esc(texto) {
    return String(texto || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

/**
 * Une líneas de descripción respetando los párrafos.
 * @param {Array<string>} lineas Líneas.
 * @returns {string} HTML de la descripción.
 */
function descripcionHtml(lineas) {
    const texto = lineas.join('\n').trim();
    if (!texto) return '';
    return texto.split(/\n\s*\n/).map((p) => `<p>${esc(p)}</p>`).join('\n');
}

/**
 * Renderiza una entrada de la API.
 * @param {Object} entrada Entrada JSDoc.
 * @returns {string} HTML de la entrada.
 */
function entradaHtml(entrada) {
    const nombre = entrada.nombre || entrada.typedef && entrada.typedef.nombre || '(sin nombre)';
    const insignia = entrada.ignorar ? ' <span class="badge">interno</span>' : '';
    const conParentesis = entrada.tipoSimbolo === 'Función' || entrada.tipoSimbolo === 'Método';
    const firma = conParentesis ? `(${(entrada.params || []).map((p) => p.nombre).join(', ')})` : '';
    let html = `\n<article class="api-entry" id="api-${esc(nombre).replace(/[^\w-]/g, '_')}">\n`;
    html += `<h3><span class="kind">${esc(entrada.tipoSimbolo || '')}</span> <code>${esc(nombre)}${esc(firma)}</code>${insignia}</h3>\n`;
    if (entrada.extiende) html += `<p class="extends">Extiende <code>${esc(entrada.extiende)}</code>.</p>\n`;
    if (entrada.tipo) html += `<p class="type">Tipo: <code>${esc(entrada.tipo)}</code></p>\n`;
    html += descripcionHtml(entrada.descripcion);
    if (entrada.params.length) {
        html += '<table class="api-table"><thead><tr><th>Parámetro</th><th>Tipo</th><th>Descripción</th></tr></thead><tbody>';
        for (const p of entrada.params) {
            html += `<tr><td><code>${esc(p.nombre)}</code>${p.opcional ? ' <em>(opcional)</em>' : ''}</td><td>${esc(p.tipo) || '—'}</td><td>${esc(p.descripcion)}</td></tr>`;
        }
        html += '</tbody></table>';
    }
    if (entrada.returns) {
        html += `<p class="returns"><strong>Devuelve</strong> <code>${esc(entrada.returns.tipo) || '—'}</code> ${esc(entrada.returns.descripcion)}</p>`;
    }
    if (entrada.propiedades.length) {
        html += '<table class="api-table"><thead><tr><th>Propiedad</th><th>Tipo</th><th>Descripción</th></tr></thead><tbody>';
        for (const p of entrada.propiedades) {
            html += `<tr><td><code>${esc(p.nombre)}</code></td><td>${esc(p.tipo) || '—'}</td><td>${esc(p.descripcion)}</td></tr>`;
        }
        html += '</tbody></table>';
    }
    if (entrada.ejemplo) {
        html += `<pre class="api-example"><code>${esc(entrada.ejemplo.join('\n').trim())}</code></pre>`;
    }
    html += '</article>\n';
    return html;
}

// ---------------------------------------------------------------------------
// Generación
// ---------------------------------------------------------------------------
const ficheros = recorrer(ROOT).sort((a, b) => a.localeCompare(b));
const secciones = [];
let totalEntradas = 0;
for (const fichero of ficheros) {
    const relativo = path.relative(ROOT, fichero).split(path.sep).join('/');
    const nombreEntidad = entidadDeFichero(relativo);
    // Por defecto solo se detallan las 7 entidades originales; --todas deja
    // que decida la presencia de JSDoc.
    if (!INCLUIR_TODAS && nombreEntidad && !ENTIDADES_ORIGINALES.has(nombreEntidad)) continue;

    const entradas = parsearFichero(fichero);
    if (!entradas.length) continue;
    totalEntradas += entradas.length;
    secciones.push({ relativo, entradas });
}

const introduccion = `
<h1>API de la interfaz ET3</h1>
<p class="lead">Referencia de las clases, funciones y métodos del proyecto, generada
directamente desde los comentarios JSDoc del código (<code>node generar_api.js</code>).</p>
<p class="lead">${INCLUIR_TODAS
    ? 'Se detallan todas las entidades que tienen documentación JSDoc.'
    : 'Solo se detallan las 7 entidades originales de la interfaz; el resto del proyecto se documenta en el sitio de JSDoc.'}</p>

<h2>Cómo definir una entidad nueva</h2>
<ol class="pasos">
  <li>Crea la carpeta <code>app/&lt;entidad&gt;/</code>.</li>
  <li>Dentro, declara la estructura de datos en <code>estructura_&lt;entidad&gt;.js</code>:
      <code>const estructura_&lt;entidad&gt; = { entity: '&lt;entidad&gt;', attributes: { ... } };</code>.</li>
  <li>Crea <code>&lt;entidad&gt;_Class.js</code> con la clase que extiende la clase general:
      <pre class="api-example"><code>class &lt;entidad&gt; extends General_Entity_Class {
    constructor(esTest = 'no') {
        super(estructura_&lt;entidad&gt;, esTest);
    }
}</code></pre></li>
  <li>Si quieres probarla con el botón TEST, añade <code>&lt;entidad&gt;_tests.js</code> con
      <code>&lt;entidad&gt;_def_tests</code> y <code>&lt;entidad&gt;_pruebas</code>.</li>
  <li>Arranca con <code>npm start</code> (o <code>node servidor_et3.js</code>): sirve la pagina y
      el manifiesto se regenera solo al crear o borrar carpetas en <code>app/</code>
      (su botón aparece o desaparece al recargar), sin tocar <code>index.html</code> ni ejecutar
      nada a mano. Sin servidor, <code>node generar_indice.js --watch</code> hace lo mismo en disco.</li>
</ol>

<h2>Qué es cada pieza</h2>
<ul class="pasos">
  <li><code>estructura_&lt;entidad&gt;.js</code>: los datos de la entidad. <code>entity</code> es el
      nombre; <code>attributes</code> describe cada atributo con tres bloques:
      <code>html</code> (cómo se dibuja el control), <code>db</code> (clave, tipo, FK) y
      <code>rules.validations</code> (reglas por acción ADD/EDIT/SEARCH).</li>
  <li><code>&lt;entidad&gt;_Class.js</code>: la clase concreta. Solo llama a
      <code>super(estructura, esTest)</code>; puede añadir validaciones personalizadas
      como métodos dentro de la clase (<code>personalized_&lt;campo&gt;()</code>;
      <code>specialized_&lt;campo&gt;()</code> también vale).</li>
  <li><code>&lt;entidad&gt;_tests.js</code>: batería de pruebas que ejecuta el botón TEST.</li>
  <li><code>General_Entity_Class</code>: motor común. Adapta la estructura, conecta el helper
      y ofrece la base de todas las entidades.</li>
  <li><code>EntityHelper</code>: hace el trabajo pesado (formularios, validaciones, tabla,
      acciones y relaciones).</li>
  <li><code>Core/</code>: utilidades DOM, formularios, tabla y validaciones generales.</li>
  <li><code>Base/</code>: la clase abstracta de entidad y la hoja de estilos.</li>
  <li><code>locale/idioma.js</code>: gestión de idiomas; los textos viven en
      <code>Textos_ES.js</code> / <code>Textos_EN.js</code> y los códigos de error pueden
      declararse como <code>codigo-ES</code> / <code>codigo-EN</code>.</li>
</ul>
`;

let cuerpo = '';
for (const seccion of secciones) {
    cuerpo += `\n<section class="api-file" id="file-${seccion.relativo.replace(/[^\w]/g, '_')}">\n`;
    cuerpo += `<h2 class="file-title"><code>${esc(seccion.relativo)}</code></h2>\n`;
    for (const entrada of seccion.entradas) cuerpo += entradaHtml(entrada);
    cuerpo += '</section>\n';
}

const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>API · Interfaz ET3 IU</title>
<style>
    :root {
        color-scheme: dark;
        --page-bg: #0b100e; --panel-bg: rgba(17, 24, 21, 0.96);
        --panel-soft: rgba(24, 33, 29, 0.96); --card-bg: #151e1a;
        --line: #25372e; --line-strong: #375444;
        --text: #e8f0ea; --text-muted: #9aad9f;
        --accent: #4ade80; --accent-soft: rgba(74, 222, 128, 0.14);
    }
    * { box-sizing: border-box; }
    body {
        margin: 0 auto; max-width: 1100px; padding: 24px clamp(16px, 4vw, 56px);
        background: var(--page-bg); color: var(--text);
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        line-height: 1.55;
    }
    h1 { font-size: clamp(1.7rem, 4vw, 2.6rem); margin: 8px 0 6px; color: var(--accent); }
    h2 { margin: 34px 0 10px; padding-bottom: 6px; border-bottom: 1px solid var(--line); font-size: 1.35rem; }
    h3 { margin: 22px 0 6px; font-size: 1.05rem; }
    h3 code { color: var(--accent); }
    .kind { color: var(--text-muted); font-size: .78rem; text-transform: uppercase; letter-spacing: .08em; }
    .badge { padding: 1px 8px; border: 1px solid var(--line-strong); border-radius: 999px; color: var(--text-muted); font-size: .72rem; }
    .lead { color: var(--text-muted); }
    code { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: .9em; }
    code { padding: 1px 5px; border-radius: 5px; background: var(--panel-soft); }
    pre code { padding: 0; background: none; }
    a { color: var(--accent); }
    .api-entry {
        margin: 12px 0; padding: 14px 16px; border: 1px solid var(--line);
        border-radius: 12px; background: var(--panel-bg);
    }
    .api-entry p { margin: 6px 0; }
    .api-table { width: 100%; margin: 10px 0; border-collapse: collapse; font-size: .88rem; }
    .api-table th, .api-table td { padding: 7px 10px; border-bottom: 1px solid var(--line); text-align: left; vertical-align: top; }
    .api-table th { color: var(--text-muted); font-size: .78rem; text-transform: uppercase; letter-spacing: .05em; }
    .api-example {
        margin: 10px 0; padding: 12px 14px; overflow-x: auto; border: 1px dashed var(--line-strong);
        border-radius: 10px; background: var(--panel-soft); color: var(--text); font-size: .84rem; line-height: 1.5;
    }
    .extends, .type, .returns { color: var(--text-muted); }
    .pasos li { margin: 6px 0; }
    .file-title { color: var(--text-muted); font-size: 1rem; }
    footer { margin: 40px 0 10px; color: var(--text-muted); text-align: center; font-size: .85rem; }
</style>
</head>
<body>
${introduccion}
<h2>Referencia por fichero (${secciones.length} ficheros · ${totalEntradas} elementos)</h2>
${cuerpo}
<footer>Generado por <code>generar_api.js</code> a partir del JSDoc del proyecto · ET3 · IU 2026-27</footer>
</body>
</html>
`;

fs.writeFileSync(SALIDA, html, 'utf8');
console.log('API.html generado:', secciones.length, 'ficheros ·', totalEntradas, 'elementos documentados');
