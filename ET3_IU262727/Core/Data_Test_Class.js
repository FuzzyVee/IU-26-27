/**
 * Motor de ejecución de la batería de pruebas de una entidad.
 *
 * Lee las definiciones (`<entidad>_def_tests`) y las pruebas
 * (`<entidad>_pruebas`) cargadas desde `_tests.js`, construye cada caso en un
 * formulario temporal, ejecuta la validación correspondiente y muestra los
 * resultados en una tabla.
 * @ignore
 */
class Data_Test {
    
    /**
     * Crea la entidad en modo test y ejecuta su batería de pruebas.
     * @param {Function} entidad Clase de la entidad a probar.
     * @returns {void}
     */
    constructor(entidad){

        
        this.actions = ["ADD","EDIT","SEARCH"]

        // se crea la entidad indicada en modo test
        this.entidad = new entidad('test');
        this.dom = new dom_fields();


        // se almacena la variable de definicion de test, pruebas no file y pruebas file
        // (los ficheros *_tests.js declaran con let, no son propiedades de window)
        this.array_def_tests = this.leerVariableGlobal(this.entidad.nombreentidad+'_def_tests');
        this.array_pruebas = this.leerVariableGlobal(this.entidad.nombreentidad+'_pruebas');

        // Una entidad puede no tener batería de tests: informar sin romper el botón.
        if (!Array.isArray(this.array_def_tests) || !Array.isArray(this.array_pruebas)) {
            this.mostrarSuiteNoCargada();
            return;
        }

        // se invoca la realizacion de pruebas
        this.data_test_class();

    }

    /**
     * Lee una variable global declarada con let/const (no vive en window).
     * @param {string} nombre Nombre de la variable.
     * @returns {*} Valor de la variable, o null si no existe.
     */
    leerVariableGlobal(nombre){
        try {
            return eval(nombre);
        } catch (error) {
            return null;
        }
    }

    /**
     * Muestra un aviso cuando la entidad no tiene tests cargados.
     */
    mostrarSuiteNoCargada(){
        const contenedor = document.getElementById('IU_Test_result_nofile');
        if (!contenedor) return;
        const mensaje = (window.traduccion && window.traduccion.test_suite_missing)
            ? window.traduccion.test_suite_missing
            : 'No hay tests de validación cargados para esta entidad.';
        contenedor.style.display = 'block';
        contenedor.textContent = mensaje;
    }

    /**
     * Carga las variables del fichero de tests de la entidad, ejecuta las
     * pruebas definidas y devuelve los resultados para mostrarlos por pantalla.
     * @returns {Array<Object>} Resultados de las pruebas.
     */

    data_test_data(){

        var pruebas = this.array_pruebas;
       
        var salidapruebas = [];

        var resultadopruebas = {
            entidad: "",
            campo: '',
            NumDef: '',
            NumPrueba: '',
            descripcion: '',
            accion: '',
            valorprueba: '',
            respuestaesperada: '',
            resultadoprueba:'',
            pruebastatus:'',
            traduccionError:''     
        };

        var contadorpruebas = 0;

        // recorro todas las pruebas definidas
        
        for (let i=0;i<pruebas.length;i++){

            resultadopruebas.entidad = pruebas[i][0];
            resultadopruebas.campo = pruebas[i][1];
            resultadopruebas.NumDef = pruebas[i][2];
            resultadopruebas.NumPrueba = pruebas[i][3];
            resultadopruebas.descripcion = '';
            resultadopruebas.accion = pruebas[i][4];

            //mostrar valores de prueba

            const mostrarValores = (valores) => {
                Object.keys(pruebas[i][5]).forEach(clave => {
                    const valor = pruebas[i][5][clave];
                    var salida = '';
                    if (typeof(valor) == 'object'){
                        Object.keys(valor).forEach(laclave => {
                            const estevalor = valor[laclave];
                            salida += laclave+'='+estevalor+'<br>';
                        });
                        resultadopruebas.valorprueba += clave+'={'+salida+'}<br>';
                    }
                    else{
                        resultadopruebas.valorprueba += clave+'='+valor+'<br>';
                    }
                });
            }

            var valores = pruebas[i][5];
            mostrarValores(valores);
                       

            resultadopruebas.respuestaesperada = pruebas[i][6];
        

            // recupero el test correspondiente a la prueba que realizo
            var def = this.devolver_def(resultadopruebas.NumDef);
            resultadopruebas.descripcion = def[4];

            // creo objeto html sino tengo cargado el formulario (para crear cada elemento dinamicamente dentro del form)
            // Se monta el campo del caso en el formulario oculto antes de validarlo.
            var elementoform = this.dom.crearElementoHtml('contenedor_IU_form', def[2], def[1], pruebas[i][5]);
            
            // se colocan los elementos de muestra de error por si falla la validacion y la entidad intenta mostrarlos
            this.dom.crearElementoHtml('contenedor_IU_form', 'span', 'span_error_'+def[1], {});
            this.dom.crearElementoHtml('contenedor_IU_form', 'a', 'error_'+def[1], {});
            this.dom.crearElementoHtml('contenedor_IU_form', 'submit', 'submit_button', {submit_button:0});

            
            //llamo a la funcion de validacion del campo según su accion
            // Método generado por EntityHelper: <ACCION>_<campo>_validation().
            var resultadoprueba = eval('this.entidad.'+resultadopruebas.accion+'_'+resultadopruebas.campo+'_validation()');
            resultadopruebas.resultadoprueba = resultadoprueba;
           

            // compruebo si el resultado del test y la respuesta esperada es la misma
            // Se compara con lo esperado: true o el código de error.
            if (resultadoprueba == resultadopruebas.respuestaesperada){
                resultadopruebas.pruebastatus = 'CORRECTO';
            }
            else{
                resultadopruebas.pruebastatus = 'INCORRECTO';
            }

            //introduccion de traduccion de error obtenido
            if (window.traduccion[resultadoprueba]){
                resultadopruebas.traduccionError = window.traduccion[resultadoprueba];
            }
            else{
                resultadopruebas.traduccionError = 'sintraduccion';
            }

            salidapruebas[contadorpruebas] = resultadopruebas;
            contadorpruebas++;
            resultadopruebas = 
                {   
                    entidad: '',
                    campo: '',
                    NumDef: '',
                    NumPrueba: '',
                    descripcion: '',
                    accion: '',
                    valorprueba: '',
                    respuestaesperada: '',  
                    resultadoprueba:'',
                    pruebastatus:'',
                    traduccionError:''      
                };

            
            this.dom.vaciarDiv('contenedor_IU_form');

        }

        return salidapruebas;
    }


    /**
     *  se comprueban las pruebas definidas contra la clase para la que son definidas.
     *  se ejecutan las pruebas y se envian al metodo showData para su muestra por pantalla
     * 
     *      @return un objeto con un objeto con clase asociativa para cada prueba
     */

    data_test_class(){


        var salidapruebas = this.data_test_data();
         // se invoca la muestra del resultado de las pruebas
        let marcados =	{
					pruebastatus: {value:'INCORRECTO', style:'background-color: red'},
                    traduccionError : {value:'sintraduccion', style:'background-color: red'}
        };
        
       this.dom.showData('IU_Test_result_nofile', salidapruebas, marcados);
       return true;

    }

    /**
     * devuelve la definición de test correspondiente al numero proporcionado
     * 
     * @param {number} num_def numero de definición de test
     * @returns {object} el array de definición de test correspondiente al numero de test puesto como parametro
     */

    devolver_def(num_def){

        for (let i=0;i<this.array_def_tests.length;i++){
            if (this.array_def_tests[i][3] == num_def){
                return this.array_def_tests[i];
            }
        }
    }
    

    

    
    
}