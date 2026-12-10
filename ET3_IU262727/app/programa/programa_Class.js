/**
 * Entidad `programa`.
 * @class
 * @extends General_Entity_Class
 */

class programa extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_programa, esTest);
    }
}

