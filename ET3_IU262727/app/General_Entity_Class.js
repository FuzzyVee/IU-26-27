/**
 * General_Entity_Class.js — IDEA DE LA SEMANA 5 preservada.
 *
 * Clase base que contiene TODA la lógica común; una nueva entidad NO necesita
 * reescribir lo que ya extiende. Solo se pasa el esquema:
 *
 *   class miEntidad extends General_Entity_Class {
 *       constructor(esTest = 'no') {
 *           super('miEntidad', [
 *               { name: 'id_mi', label: 'ID', type: 'text', isPK: true,
 *                 rules: { ADD: {...}, EDIT: {...}, SEARCH: {...} } },
 *               // ...más campos; añade `personalized` en las reglas y define
 *               //   prototype.personalize_<campo> / método para validar.
 *           ], ['id_mi'], [], esTest);
 *       }
 *   }
 *
 * Genera validaciones por campo y por acción, handlers de submit, formularios
 * (ADD/EDIT/SEARCH/DELETE/SHOWCURRENT), tabla de datos, etc. vía EntityHelper.
 * Cumple la estructura base de entidad_estructura.js (entity + attributes).
 */
class General_Entity_Class extends AbstractEntidad {
    constructor(nombreentidad, fields = [], columnasamostrar = [], mostrarespecial = [], esTest = 'no') {
        super();

        this.nombreentidad = nombreentidad;
        this.fields = fields;
        this.columnasamostrar = (columnasamostrar && columnasamostrar.length > 0)
            ? columnasamostrar
            : fields.map(f => f.name);
        this.mostrarespecial = mostrarespecial || [];
        this.atributos = fields.map(f => f.name);
        this.datos = [];

        // Conecta el helper compartido (no hace falta reescribir nada).
        // EntityHelper configura dom, validations, access_functions y genera
        // los métodos de validación y submit dinámicamente.
        this.helper = new EntityHelper(this);

        if (esTest !== 'test') this.SEARCH();
    }

    /**
     * Genera (sin guardar) un esqueleto de clase para una entidad nueva,
     * con explicación "estilo API", basado en la estructura actual.
     */
    generarCodigoNuevaClase(nombreNueva = 'mi_entidad', fieldsEjemplo = null) {
        const fields = fieldsEjemplo || this.fields || [];
        return General_Entity_Class.generarCodigoNuevaClase(this.nombreentidad, nombreNueva, fields);
    }

    static generarCodigoNuevaClase(entidadActual, nombreNueva = 'mi_entidad', fieldsEjemplo = null) {
        const fields = (fieldsEjemplo && fieldsEjemplo.length)
            ? fieldsEjemplo
            : [
                { name: 'id_' + nombreNueva, label: 'ID', type: 'text', isPK: true,
                  rules: { ADD: { min_size: 1, max_size: 11, format: '^[0-9]+$' }, EDIT: { min_size: 1, max_size: 11, format: '^[0-9]+$' } } },
                { name: 'nombre_' + nombreNueva, label: 'Nombre', type: 'text',
                  rules: { ADD: { min_size: 2, max_size: 45 }, EDIT: { min_size: 2, max_size: 45 }, SEARCH: { max_size: 45 } } }
            ];

        const jsonFields = JSON.stringify(fields, null, 4).replace(/^/gm, '    ');

        return `/* =================================================================
 * app/${nombreNueva}/${nombreNueva}_Class.js
 *
 * Nueva clase de entidad. Guarda como app/${nombreNueva}/${nombreNueva}_Class.js
 * y NO necesitas editar index.html ni ninguna otra clase:
 *   1) \`bun generar_indice.js\` reindexa app/** /*_Class.js, o
 *   2) \`RegistroEntidades.cargarClase('${nombreNueva}')\` en caliente, o
 *   3) el <script> se inyecta automáticamente por la convención
 *      app/<nombre>/<nombre>_Class.js vía RegistroEntidades.cargarDesdeIndice().
 * Al final, registrarse solo: RegistroEntidades.registrar('${nombreNueva}', ${nombreNueva}).
 *
 * Estructura base (entidad_estructura.js): entity + attributes con html/db/rules.
 * Campo con validación personalizada: añade \`personalized\` en las reglas
 * (string 'nombreMetodo' o true -> personalize_<campo>) y define el método.
 * ================================================================= */
class ${nombreNueva} extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar 'test' para saltar el SEARCH inicial.
     */
    constructor(esTest = 'no') {
        super(
            '${nombreNueva}',          // nombreentidad
            ${jsonFields},             // fields (html/db/rules; flag 'personalized' activa validación propia)
            ['id_${nombreNueva}'],     // columnasamostrar
            [],                         // mostrarespecial
            esTest                      // 'test' para saltar SEARCH inicial
        );

        // Relaciones (clave foránea) vía la clase Relacion:
        // Relaciones.registrar({
        //     origen: '${nombreNueva}', origenCampo: 'id_otro',
        //     destino: 'otro', destinoClave: 'id_otro', etiqueta: 'nombre_otro', tipo: 'muchos_a_uno'
        // });
    }
}

/* Ejemplo de validación personalizada (activada por la flag \`personalized\`):
${nombreNueva}.prototype.personalize_<campo> = function () {
    const input = document.getElementById('<campo>');
    if (!input || !input.value) return true;
    return <condición> ? true : '<campo>_personalized_ko';
};
*/

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('${nombreNueva}', ${nombreNueva});
else entornoRegistro.${nombreNueva} = ${nombreNueva};
`;
    }
}

if (typeof window !== 'undefined') window.General_Entity_Class = General_Entity_Class;
else if (typeof globalThis !== 'undefined') globalThis.General_Entity_Class = General_Entity_Class;
if (typeof module !== 'undefined' && module.exports) module.exports = General_Entity_Class;
