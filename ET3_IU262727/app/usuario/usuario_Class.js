/**
 * Entidad `usuario`.
 * @class
 * @extends General_Entity_Class
 *
 * Las validaciones personalizadas van DENTRO de la clase, como métodos
 * `personalized_<campo>()` (EntityHelper también los acepta como
 * `specialized_<campo>()`, por eso cada uno tiene su alias justo debajo).
 */

class usuario extends General_Entity_Class {
    /**
     * @param {string} [esTest='no'] Pasar `'test'` para saltar el `SEARCH` inicial.
     */
    constructor(esTest = 'no') {
        super(estructura_usuario, esTest);
    }

    /**
     * Validates the checksum letter and structure of a Spanish DNI or NIE.
     * @returns {boolean|string} True when valid or empty; otherwise the DNI error code.
     */
    personalized_dni() {
        const input = document.getElementById('dni');
        if (!input || !input.value) return true;

        const valor = input.value.trim().toUpperCase();

        if (valor.length !== 9) {
            return true;
        }

        // Validar estructura: DNI NIE
        const regexNIF = /^([0-9]{8}[A-Z]|[XYZ][0-9]{7}[A-Z])$/;
        if (!regexNIF.test(valor)) {
            return 'dni_format_ko';
        }

        // Convertir la letra inicial del NIE a su número equivalente
        let numeroStr = valor.substring(0, 8)
            .replace(/^X/, '0')
            .replace(/^Y/, '1')
            .replace(/^Z/, '2');

        // Algoritmo Módulo 23 DNI
        const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
        const numero = parseInt(numeroStr, 10);
        const letraCalculada = letras.charAt(numero % 23);

        // Comprobar si la letra final coincide
        if (valor.charAt(8) !== letraCalculada) {
            return 'dni_personalized_ko';
        }

        return true;
    }

    /** Alias de personalized_dni(). */
    specialized_dni() {
        return this.personalized_dni();
    }
}
