/**
 * Entidad `persona`.
 * @class
 * @extends General_Entity_Class
 *
 * Las validaciones personalizadas van DENTRO de la clase, como métodos
 * `personalized_<campo>()` (EntityHelper también los acepta como
 * `specialized_<campo>()`, por eso cada uno tiene su alias justo debajo).
 * Nada de asignaciones fuera de la clase: basta copiar este patrón en
 * cualquier clase nueva y declararlo en la estructura con
 * `personalized: ["personalized_<campo>"]` o `personalized: [true, codigo]`.
 */

class persona extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_persona, esTest);
    }

    /**
     * Validates that the entered birth date is a real date in dd/mm/yyyy format.
     * @returns {boolean|string} True when valid or empty; otherwise the date error code.
     */
    personalized_fechaNacimiento_persona() {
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
    }

    /** Alias de personalized_fechaNacimiento_persona(). */
    specialized_fechaNacimiento_persona() {
        return this.personalized_fechaNacimiento_persona();
    }

    /**
     * Validates the checksum letter of a Spanish DNI.
     * @returns {boolean|string} True when valid or empty; otherwise the DNI error code.
     */
    personalized_dni() {
        // En persona el DNI es un select con autocompletado: lo tecleado
        // vive en el input visible (ac_input_dni), no en el select oculto.
        const input = document.getElementById('ac_input_dni') || document.getElementById('dni');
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
    }

    /** Alias de personalized_dni(). */
    specialized_dni() {
        return this.personalized_dni();
    }

    /**
     * Validates that a Spanish phone number starts with 6–9.
     * @returns {boolean|string} True when valid or empty; otherwise the phone error code.
     */
    personalized_telefono_persona() {
        const input = document.getElementById('telefono_persona');
        if (!input || !input.value) return true;

        return /^[6-9][0-9]{8}$/.test(input.value)
            ? true
            : 'telefono_persona_personalized_ko';
    }

    /** Alias de personalized_telefono_persona(). */
    specialized_telefono_persona() {
        return this.personalized_telefono_persona();
    }

    /**
     * Validates the email address with stricter local-part and domain rules.
     * @returns {boolean|string} True when valid or empty; otherwise the email error code.
     */
    personalized_email_persona() {
        const input = document.getElementById('email_persona');
        if (!input || !input.value) return true;

        const emailPattern = /^(?!\.)(?!.*\.\.)[a-zA-Z0-9_%+-]+(?:\.[a-zA-Z0-9_%+-]+)*@(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}$/;
        return emailPattern.test(input.value)
            ? true
            : 'email_persona_personalized_ko';
    }

    /** Alias de personalized_email_persona(). */
    specialized_email_persona() {
        return this.personalized_email_persona();
    }
}
