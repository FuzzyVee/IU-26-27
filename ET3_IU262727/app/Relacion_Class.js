/**
 * Relacion_Class.js — clase que define CÓMO SE DEFINEN LAS RELACIONES entre entidades.
 *
 * Una Relacion describe una asociación (FK) entre dos entidades:
 *   origen       : entidad que contiene la clave foránea        (ej. 'usuario')
 *   origenCampo  : campo FK en la entidad origen                 (ej. 'id_rol')
 *   destino      : entidad referenciada                          (ej. 'rol')
 *   destinoClave : clave primaria en destino                     (ej. 'id_rol')
 *   etiqueta     : campo a MOSTRAR como nombre (no la clave)     (ej. 'rol_name')
 *   tipo         : 'muchos_a_uno' | 'uno_a_muchos' | 'muchos_a_muchos'
 *
 * El registro global `Relaciones` guarda las relaciones declaradas y permite
 * resolver la etiqueta visible de una clave foránea.
 */

class Relacion {
    /**
     * @param {Object} [cfg] Configuración de la relación.
     * @param {string} [cfg.nombre] Nombre único de la relación.
     * @param {string} [cfg.origen] Entidad origen.
     * @param {string} [cfg.origenCampo] Campo clave foránea en el origen.
     * @param {string} [cfg.destino] Entidad destino.
     * @param {string} [cfg.destinoClave] Clave primaria en el destino.
     * @param {string} [cfg.etiqueta] Campo visible del destino.
     * @param {string} [cfg.tipo] Tipo de relación.
     */
    constructor(cfg) {
        // Los valores por defecto permiten registrar una relación con solo
        // origen, campo y destino.
        cfg = cfg || {};
        this.nombre = cfg.nombre || ((cfg.origen || '') + '_' + (cfg.origenCampo || '') + '_' + (cfg.destino || ''));
        this.origen = cfg.origen || null;
        this.origenCampo = cfg.origenCampo || null;
        this.destino = cfg.destino || null;
        this.destinoClave = cfg.destinoClave || cfg.referenceKey || cfg.origenCampo || 'id';
        this.etiqueta = cfg.etiqueta || cfg.optionLabel || null;
        this.tipo = cfg.tipo || 'muchos_a_uno';
    }

    /** Resuelve la etiqueta visible de `valorClave` buscando en `registrosDestino`. */
    resolverEtiqueta(valorClave, registrosDestino) {
        if (valorClave === null || valorClave === undefined || valorClave === '') return valorClave;
        // Sin registros (o sin coincidencia) se devuelve la clave tal cual.
        if (!Array.isArray(registrosDestino) || registrosDestino.length === 0) return valorClave;

        const clave = this.destinoClave;
        const fila = registrosDestino.find(r => String(this.valorDe(r, clave)) === String(valorClave));
        if (!fila) return valorClave;

        const etiquetaCampo = this.etiqueta || this.inferirEtiqueta(fila, clave);
        const etiqueta = this.valorDe(fila, etiquetaCampo);
        return (etiqueta !== undefined && etiqueta !== null && etiqueta !== '') ? etiqueta : valorClave;
    }

    /** Lee un valor de una fila tolerando nombres normalizados (id_rol / idRol). */
    valorDe(fila, campo) {
        if (!fila || typeof fila !== 'object') return undefined;
        if (fila[campo] !== undefined) return fila[campo];
        const norm = campo.toLowerCase().replace(/[^a-z0-9]/g, '');
        const k = Object.keys(fila).find(key => key.toLowerCase().replace(/[^a-z0-9]/g, '') === norm);
        return k ? fila[k] : undefined;
    }

    /** Si no hay `etiqueta`, elige el primer campo no-clave y no-id que parezca nombre. */
    inferirEtiqueta(fila, claveExcluir) {
        const claves = Object.keys(fila);
        const nombrePatron = /nombre|name|label|titulo|título|descrip|descripcion|descripción|rol|usuario|accion|funcionalidad/i;
        const esId = k => /^id[_-]/i.test(k) || /_id$/i.test(k) || k.toLowerCase() === claveExcluir.toLowerCase();
        // Se prefiere un campo que suene a nombre antes que la propia clave.
        const preferida = claves.find(k => k !== claveExcluir && !esId(k) && nombrePatron.test(k) && typeof fila[k] !== 'object');
        if (preferida) return preferida;
        const noId = claves.find(k => k !== claveExcluir && !esId(k) && typeof fila[k] !== 'object');
        return noId || claveExcluir;
    }
}

/**
 * Registro global de relaciones entre entidades.
 * @namespace Relaciones
 */
var Relaciones = (function () {
    // Registro global compartido por todas las entidades.
    var registros = {};
    return {
        registrar: function (cfg) {
            const rel = cfg instanceof Relacion ? cfg : new Relacion(cfg);
            registros[rel.nombre] = rel;
            return rel;
        },
        para: function (origen, campo) {
            return Object.values(registros).find(r => r.origen === origen && r.origenCampo === campo) || null;
        },
        /**
         * Construye (sin registrar) una Relacion a partir de un campo de entidad.
         * @memberof Relaciones
         * @param {string} entidadNombre Nombre de la entidad origen.
         * @param {Object} field Campo con isFK y metadatos de la relación.
         * @returns {Relacion|null} Relación construida o null.
         */
        desdeCampo: function (entidadNombre, field) {
            if (!field || !field.isFK) return null;
            return new Relacion({
                origen: entidadNombre,
                origenCampo: field.name,
                destino: field.referenceEntity || field.name.replace(/^id_/, ''),
                destinoClave: field.referenceKey || field.name,
                etiqueta: field.optionLabel || null
            });
        }
    };
})();

if (typeof window !== 'undefined') { window.Relacion = Relacion; window.Relaciones = Relaciones; }
else if (typeof globalThis !== 'undefined') { globalThis.Relacion = Relacion; globalThis.Relaciones = Relaciones; }
if (typeof module !== 'undefined' && module.exports) module.exports = { Relacion, Relaciones };
