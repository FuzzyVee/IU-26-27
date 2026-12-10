/**
 * Entidad `form_entity`.
 * @class
 * @extends General_Entity_Class
 */
class form_entity extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_form_entity, esTest);
    }
}
