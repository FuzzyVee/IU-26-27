/**
 * Entidad `rol`.
 * @class
 * @extends General_Entity_Class
 */

class rol extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_rol, esTest);
    }
}

