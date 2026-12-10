/**
 * Entidad `analysis_preparation`.
 * @class
 * @extends General_Entity_Class
 */

class analysis_preparation extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_analysis_preparation, esTest);
    }
}

