/**
 * Entidad `Montse_aportacion`.
 * @class
 * @extends General_Entity_Class
 */

class Montse_aportacion extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_Montse_aportacion, esTest);
    }
}

