/**
 * `form_entity` — formularios de entidad registrados en el backend.
 *
 * Definición en el formato oficial de `entidad_estructura.js`
 * (`estructura_<entidad>` con entity + attributes{html, db, rules.validations}).
 * `General_Entity_Class.fromEstructura` la adapta al motor interno.
 */
const estructura_form_entity = {
    entity: 'form_entity',
    attributes: {
        id_form_entity: {
            html: {
                tag: 'input',
                type: 'text',
                component_visible_size: 6
            },
            db: {
                is_pk: true,
                is_autoincrement: true,
                type: ['int']
            },
            rules: {
                validations: {
                    ADD: {
                        max_size: [11, 'id_form_entity_max_size_ko'],
                        exp_reg: ['^[0-9]+$', 'id_form_entity_format_ko']
                    },
                    EDIT: {
                        min_size: [1, 'id_form_entity_min_size_ko'],
                        max_size: [11, 'id_form_entity_max_size_ko'],
                        exp_reg: ['^[0-9]+$', 'id_form_entity_format_ko']
                    },
                    SEARCH: {
                        max_size: [11, 'id_form_entity_max_size_ko'],
                        exp_reg: ['^[0-9]+$', 'id_form_entity_format_ko']
                    }
                }
            }
        },
        name_entity: {
            html: {
                tag: 'input',
                type: 'text',
                component_visible_size: 40
            },
            db: {
                type: ['string'],
                is_null: { ADD: false, EDIT: false, SEARCH: true }
            },
            rules: {
                validations: {
                    ADD: {
                        min_size: [1, 'name_entity_min_size_ko'],
                        max_size: [40, 'name_entity_max_size_ko']
                    },
                    EDIT: {
                        min_size: [1, 'name_entity_min_size_ko'],
                        max_size: [40, 'name_entity_max_size_ko']
                    },
                    SEARCH: {
                        max_size: [40, 'name_entity_max_size_ko']
                    }
                }
            }
        }
    }
};

class form_entity extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_form_entity, esTest);
    }
}

// Registro automático en el menú dinámico (RegistroEntidades).
var entornoRegistro = (typeof window !== 'undefined') ? window : globalThis;
if (entornoRegistro.RegistroEntidades) entornoRegistro.RegistroEntidades.registrar('form_entity', form_entity);
else entornoRegistro.form_entity = form_entity;
