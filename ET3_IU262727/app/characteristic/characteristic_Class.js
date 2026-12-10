/**
 * Entidad `characteristic`.
 * @class
 * @extends General_Entity_Class
 */

class characteristic extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_characteristic, esTest);
    }
}

