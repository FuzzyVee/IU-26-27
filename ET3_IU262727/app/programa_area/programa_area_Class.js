/**
 * Entidad `programa_area`.
 * @class
 * @extends General_Entity_Class
 */

class programa_area extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_programa_area, esTest);
    }
}

