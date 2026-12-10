/**
 * EstiloDinamico.js — Fondo reactivo de cuadrícula de puntos.
 *
 * Dibuja una retícula de puntos en un <canvas> fijo a pantalla completa
 * (#background-portal). Al mover el ratón, los puntos cercanos se iluminan
 * en azul y conservan una energía que decae con el tiempo, dejando un rastro
 * luminoso que se desvanece detrás del cursor.
 *
 * Inspirado en el fondo dinámico de https://rimjob.dog/ (grid de puntos que
 * se ilumina en azul alrededor del ratón con estela fading).
 * Compatible con Base/css/EstiloDinamico.css.
 */
(function () {
    'use strict';

    var PORTAL_ID = 'background-portal';
    var CANVAS_ID = 'reactive-dots-canvas';
    var CONFIG = {
        spacing: 18,        // separación entre puntos de la retícula (px)
        radius: 170,        // radio de iluminación alrededor del ratón (px)
        dotRadius: 0.5,     // radio base del punto (px)
        baseAlpha: 0.16,    // opacidad de los puntos sin iluminar
        halfLife: 420,      // ms que tarda el brillo en reducirse a la mitad
        maxEnergy: 0.9      // energía máxima por punto
    };

    var canvas = null;
    var ctx = null;
    var dots = [];
    var dpr = 1;
    var width = 0;
    var height = 0;
    var mouse = { x: -9999, y: -9999, active: false };
    var lastMouse = null;
    var needsIlluminate = false;
    var rafId = null;
    var lastFrame = 0;

    function rand(min, max) {
        return Math.random() * (max - min) + min;
    }

    /**
     * Crea (si no existe) el contenedor del fondo animado.
     * @returns {HTMLElement} Contenedor del fondo.
     */
    function ensurePortal() {
        // El contenedor se crea una sola vez y queda detrás de la interfaz.
        var portal = document.getElementById(PORTAL_ID);
        if (!portal) {
            portal = document.createElement('div');
            portal.id = PORTAL_ID;
            document.body.insertBefore(portal, document.body.firstChild);
        }
        return portal;
    }

    /** Ajusta el canvas al tamaño de la ventana y reconstruye la retícula. */
    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        // En pantallas retina se dibuja al doble y se escala con CSS.
        dpr = window.devicePixelRatio || 1;
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
        if (ctx && ctx.setTransform) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        buildGrid();
    }

    /** Genera los puntos de la retícula según el tamaño actual. */
    function buildGrid() {
        // Retícula uniforme; se reconstruye al cambiar el tamaño de la ventana.
        dots = [];
        for (var y = CONFIG.spacing / 2; y < height + CONFIG.spacing; y += CONFIG.spacing) {
            for (var x = CONFIG.spacing / 2; x < width + CONFIG.spacing; x += CONFIG.spacing) {
                dots.push({ x: x, y: y, energy: 0 });
            }
        }
    }

    /**
     * Distancia de un punto al segmento recorrido por el ratón desde la
     * última posición. Así el rastro es continuo incluso si el ratón se
     * mueve rápido entre dos frames.
     */
    function distanceToSegment(px, py, ax, ay, bx, by) {
        var dx = bx - ax;
        var dy = by - ay;
        var lenSq = dx * dx + dy * dy;
        if (lenSq === 0) {
            return Math.hypot(px - ax, py - ay);
        }
        var t = ((px - ax) * dx + (py - ay) * dy) / lenSq;
        t = Math.max(0, Math.min(1, t));
        return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
    }

    /**
     * Ilumina los puntos cercanos al recorrido del ratón.
     * @param {number} now Marca de tiempo del frame.
     */
    function illuminate(now) {
        if (!mouse.active) return;
        var ax = lastMouse ? lastMouse.x : mouse.x;
        var ay = lastMouse ? lastMouse.y : mouse.y;
        var bx = mouse.x;
        var by = mouse.y;
        var r = CONFIG.radius;

        for (var i = 0; i < dots.length; i++) {
            var dot = dots[i];
            var dist = distanceToSegment(dot.x, dot.y, ax, ay, bx, by);
            if (dist < r) {
                // caída suave: más brillo cuanto más cerca del cursor
                var t = 1 - dist / r;
                var target = t * t * CONFIG.maxEnergy;
                if (target > dot.energy) dot.energy = target;
            }
        }
        lastMouse = { x: bx, y: by };
    }

    /**
     * Dibuja un frame de la animación y programa el siguiente.
     * @param {number} now Marca de tiempo del frame.
     */
    function frame(now) {
        if (!ctx) return;
        var dt = lastFrame ? Math.min(now - lastFrame, 50) : 16;
        lastFrame = now;

        // Solo iluminar cuando el ratón se ha movido: así la estela se desvanece
        // cuando el cursor se detiene.
        if (needsIlluminate) {
            illuminate(now);
            needsIlluminate = false;
        }
        // Un único requestAnimationFrame mantiene la animación.
        ctx.clearRect(0, 0, width, height);

        // decaimiento exponencial: rastro que se desvanece suavemente
        var decay = Math.pow(0.5, dt / CONFIG.halfLife);

        for (var i = 0; i < dots.length; i++) {
            var dot = dots[i];
            dot.energy *= decay;
            if (dot.energy < 0.01) dot.energy = 0;

            var alpha = CONFIG.baseAlpha + dot.energy * 0.45;
            // azul: tono 215 cuando reposo, 210 (más vivo) al iluminarse
            var hue = 215 - dot.energy * 8;
            var light = 39 + dot.energy * 24;
            var color = 'hsla(' + hue + ', 100%, ' + light + '%, ' + alpha + ')';

            ctx.beginPath();
            ctx.arc(dot.x, dot.y, CONFIG.dotRadius + dot.energy * 1.1, 0, Math.PI * 2);
            ctx.fillStyle = color;
            if (dot.energy > 0.05 && ctx.shadowBlur !== undefined) {
                ctx.shadowBlur = 6 * dot.energy;
                ctx.shadowColor = 'rgba(59, 130, 246, ' + dot.energy * 0.45 + ')';
            }
            ctx.fill();
            if (ctx.shadowBlur !== undefined) ctx.shadowBlur = 0;
        }

        rafId = window.requestAnimationFrame(frame);
    }

    /**
     * Actualiza la posición del ratón.
     * @param {MouseEvent|PointerEvent} event Evento de movimiento.
     */
    function onMove(event) {
        // Se guarda la posición; el brillo real se calcula en el siguiente frame.
        mouse.x = event.clientX;
        mouse.y = event.clientY;
        mouse.active = true;
        needsIlluminate = true;
    }

    /** Inicializa el canvas, los eventos y la animación del fondo. */
    function init() {
        if (document.getElementById('estilo-dinamico-init')) return;

        // Marca para no montar dos canvas si el script se carga dos veces.
        var marker = document.createElement('div');
        marker.id = 'estilo-dinamico-init';
        marker.style.display = 'none';
        document.body.appendChild(marker);

        var portal = ensurePortal();
        canvas = document.createElement('canvas');
        canvas.id = CANVAS_ID;
        canvas.setAttribute('aria-hidden', 'true');
        portal.appendChild(canvas);
        ctx = canvas.getContext && canvas.getContext('2d');

        resize();

        document.addEventListener('mousemove', onMove, { passive: true });
        document.addEventListener('pointermove', onMove, { passive: true });
        window.addEventListener('resize', resize);

        window.estiloDinamico = {
            pause: function () { if (rafId) { window.cancelAnimationFrame(rafId); rafId = null; } },
            resume: function () { if (!rafId) { lastFrame = 0; rafId = window.requestAnimationFrame(frame); } }
        };

        if (ctx) rafId = window.requestAnimationFrame(frame);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
