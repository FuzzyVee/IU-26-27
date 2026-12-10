/**
 * Entidad `Montse_ubicacion`.
 * @class
 * @extends General_Entity_Class
 */

class Montse_ubicacion extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_Montse_ubicacion, esTest);
    }
}

