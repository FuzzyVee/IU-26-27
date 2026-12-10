/**
 * Entidad `alumnograduacion`.
 * @class
 * @extends General_Entity_Class
 */

class alumnograduacion extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_alumnograduacion, esTest);
    }
}

