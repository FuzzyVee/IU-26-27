/**
 * Entidad `field_entity`.
 * @class
 * @extends General_Entity_Class
 */

class field_entity extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_field_entity, esTest);
    }
}

