/**
 * Entidad `persona`.
 * @class
 * @extends General_Entity_Class
 */

class persona extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_persona, esTest);
    }
}
/**
 * Validates that the entered birth date is a real date in dd/mm/yyyy format.
 * @returns {boolean|string} True when valid or empty; otherwise the date error code.
 */
persona.prototype.personalize_fechaNacimiento_persona = function() {
    const input = document.getElementById('fechaNacimiento_persona');
    if (!input || !input.value) return true;

    const fecha = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(input.value);
    if (!fecha) return 'fechaNacimiento_persona_personalized_ko';

    const dia = Number(fecha[1]);
    const mes = Number(fecha[2]);
    const anio = Number(fecha[3]);
    const fechaNacimiento = new Date(anio, mes - 1, dia);

    return fechaNacimiento.getFullYear() === anio &&
        fechaNacimiento.getMonth() === mes - 1 &&
        fechaNacimiento.getDate() === dia
        ? true
        : 'fechaNacimiento_persona_personalized_ko';
};

/**
 * Validates the checksum letter of a Spanish DNI.
 * @returns {boolean|string} True when valid or empty; otherwise the DNI error code.
 */
persona.prototype.personalize_dni = function() {
    const input = document.getElementById('dni');
    if (!input || !input.value) return true;

    const valor = input.value.trim().toUpperCase();

    if (!/^[0-9]{8}[A-Z]$/.test(valor)) {
        // Un formato inválido no debe llegar al cálculo de la letra.
        return 'dni_format_ko';
    }

    const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
    const numero = parseInt(valor.substring(0, 8), 10);
    const letraCalculada = letras.charAt(numero % 23);

    if (valor.charAt(8) !== letraCalculada) {
        return 'dni_personalized_ko';
    }

    return true;
};

/**
 * Validates that a Spanish phone number starts with 6–9.
 * @returns {boolean|string} True when valid or empty; otherwise the phone error code.
 */
persona.prototype.personalize_telefono_persona = function() {
    const input = document.getElementById('telefono_persona');
    if (!input || !input.value) return true;

    return /^[6-9][0-9]{8}$/.test(input.value)
        ? true
        : 'telefono_persona_personalized_ko';
};

/**
 * Validates the email address with stricter local-part and domain rules.
 * @returns {boolean|string} True when valid or empty; otherwise the email error code.
 */
persona.prototype.personalize_email_persona = function() {
    const input = document.getElementById('email_persona');
    if (!input || !input.value) return true;

    const emailPattern = /^(?!\.)(?!.*\.\.)[a-zA-Z0-9_%+-]+(?:\.[a-zA-Z0-9_%+-]+)*@(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}$/;
    return emailPattern.test(input.value)
        ? true
        : 'email_persona_personalized_ko';
};
