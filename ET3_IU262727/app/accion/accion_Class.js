/**
 * Entidad `accion`.
 * @class
 * @extends General_Entity_Class
 * @ignore
 */

class accion extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_accion, esTest);
    }
}

