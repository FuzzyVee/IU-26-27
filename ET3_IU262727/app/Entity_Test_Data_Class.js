/**
 * Lanzador de la batería de tests de una entidad desde la interfaz.
 *
 * Refactoriza los métodos de Data_Test manteniendo su definición y añade la
 * presentación de resultados en la ventana emergente.
 * @class
 * @extends Data_Test
 * @ignore
 */
class entity_Test_Data extends Data_Test{
    /**
     * @param {Function} entidad Clase de la entidad a probar.
     */
    constructor(entidad){
        super(entidad);
    }

    /**
     * Ejecuta los tests y muestra sus resultados en la ventana emergente.
     * @returns {boolean} true cuando los resultados se han presentado.
     */
    data_test_class() {
        const result = super.data_test_class();
        try {
            this.entidad.dom.mostrarVentanaResultadosTests();
        } catch (error) {
            // Si el navegador bloquea la ventana emergente, los resultados ya
            // están visibles en #IU_Test_result_nofile.
            const contenedor = document.getElementById('IU_Test_result_nofile');
            if (contenedor) contenedor.style.display = 'block';
            console.warn(error.message || error);
        }
        return result;
    }

}