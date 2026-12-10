/**
 * Entidad `funcionalidad`.
 * @class
 * @extends General_Entity_Class
 */

class funcionalidad extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_funcionalidad, esTest);
    }
}

