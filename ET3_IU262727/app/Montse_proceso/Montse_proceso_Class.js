/**
 * Entidad `Montse_proceso`.
 * @class
 * @extends General_Entity_Class
 */

class Montse_proceso extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_Montse_proceso, esTest);
    }
}

