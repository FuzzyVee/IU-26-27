/**
 * Entidad `Montse_usuario`.
 * @class
 * @extends General_Entity_Class
 */

class Montse_usuario extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_Montse_usuario, esTest);
    }
}

