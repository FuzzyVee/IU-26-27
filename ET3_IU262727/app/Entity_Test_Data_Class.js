/**
 * clase para poder refactorizar los metodos que se considere adecuados manteniendo la definición de los mismos y para inclusión de nuevos métodos
 */

class entity_Test_Data extends Data_Test{
    constructor(entidad){
        super(entidad);
    }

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