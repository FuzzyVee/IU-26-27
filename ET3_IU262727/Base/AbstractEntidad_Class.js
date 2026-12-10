/**
 * Clase base abstracta de las entidades de la interfaz.
 *
 * Conserva el estado común y la gestión de columnas visibles. El ciclo de vida
 * de la entidad (ADD, EDIT, DELETE, SEARCH, formularios y tabla) lo aporta
 * EntityHelper, que General_Entity_Class conecta en su constructor.
 * @ignore
 */
class AbstractEntidad{

    constructor(){
        
    }

    /**
	 * Modifica el array de columnas a mostrar al hacer click sobre el atributo en el select poniendolo como oculto o como visible
	 * @param {string} atributo 
	 */
	modificarcolumnasamostrar(atributo){

		if (this.columnasamostrar.includes(atributo)){
			// borrar ese atributo
			this.columnasamostrar = this.columnasamostrar.filter(columna => columna != atributo);
		}
		else{
			// añadir
			this.columnasamostrar.push(atributo);
		}
		
		this.dom.mostrarocultarcolumnas(this.columnasamostrar, this.atributos);
		this.dom.crearSeleccionablecolumnas(this.columnasamostrar, this.atributos);

	}

}
