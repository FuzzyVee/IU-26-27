/**
 * Entidad `alumnograduacion`.
 * @class
 * @extends General_Entity_Class
 *
 * Las validaciones personalizadas van DENTRO de la clase, como métodos
 * `personalized_<campo>()` (EntityHelper también los acepta como
 * `specialized_<campo>()`, por eso cada uno tiene su alias justo debajo).
 */

class alumnograduacion extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_alumnograduacion, esTest);
    }

    /**
     * Validates the checksum letter of a Spanish DNI.
     * La estructura lo activa con `personalized: ["personalized_alumnograduacion_dni"]`;
     * EntityHelper también lo encuentra como `specialized_alumnograduacion_dni`.
     * @returns {boolean|string} True when valid or empty/partial (SEARCH); otherwise the DNI error code.
     */
    personalized_alumnograduacion_dni() {
        const input = document.getElementById('alumnograduacion_dni');
        if (!input || !input.value) return true;

        const valor = input.value.trim().toUpperCase();

        // En SEARCH se admiten valores parciales; la letra solo se comprueba con 9 caracteres.
        if (valor.length !== 9) return true;

        if (!/^[0-9]{8}[A-Z]$/.test(valor)) {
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

    /** Alias de personalized_alumnograduacion_dni(). */
    specialized_alumnograduacion_dni() {
        return this.personalized_alumnograduacion_dni();
    }
}
