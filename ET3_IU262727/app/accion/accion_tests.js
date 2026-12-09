/**
 * Definiciones de los tests de la entidad accion: campo, tipo de test, acción y resultado esperado.
 * @type {Array<Array>}
 */
let accion_def_tests = Array(
   Array("accion", "id_accion", "input", 1, "cumple tamaño numerico minimo id_accion en ADD", "min_size", "ADD", "id_accion_min_size_ko", "Minimo 1"),
   Array("accion", "id_accion", "input", 2, "cumple tamaño numerico minimo id_accion en EDIT", "min_size", "EDIT", "id_accion_min_size_ko", "Minimo 1"),
   Array("accion", "id_accion", "input", 3, "cumple tamaño numerico maximo id_accion en ADD", "max_size", "ADD", "id_accion_max_size_ko", "Maximo 11"),
   Array("accion", "id_accion", "input", 4, "cumple tamaño numerico maximo id_accion en EDIT", "max_size", "EDIT", "id_accion_max_size_ko", "Maximo 11"),
   Array("accion", "id_accion", "input", 5, "es correcto id_accion en ADD", "valid", "ADD", true, "ID accion correcto"),
   Array("accion", "id_accion", "input", 6, "es correcto id_accion en EDIT", "valid", "EDIT", true, "ID accion correcto"),
   Array("accion", "nombre_accion", "input", 7, "cumple tamaño minimo nombre_accion en ADD", "min_size", "ADD", "nombre_accion_min_size_ko", "Nombre muy corto (min 5)"),
   Array("accion", "nombre_accion", "input", 8, "cumple tamaño minimo nombre_accion en EDIT", "min_size", "EDIT", "nombre_accion_min_size_ko", "Nombre muy corto (min 5)"),
   Array("accion", "nombre_accion", "input", 9, "cumple tamaño maximo nombre_accion en ADD", "max_size", "ADD", "nombre_accion_max_size_ko", "Nombre muy largo (max 48)"),
   Array("accion", "nombre_accion", "input", 10, "cumple tamaño maximo nombre_accion en EDIT", "max_size", "EDIT", "nombre_accion_max_size_ko", "Nombre muy largo (max 48)"),
   Array("accion", "nombre_accion", "input", 11, "cumple tamaño maximo nombre_accion en SEARCH", "max_size", "SEARCH", "nombre_accion_max_size_ko", "Nombre muy largo (max 48)"),
   Array("accion", "nombre_accion", "input", 12, "cumple formato alfabetico con ñ en ADD", "format", "ADD", "nombre_accion_format_ko", "Formato invalido"),
   Array("accion", "nombre_accion", "input", 13, "cumple formato alfabetico con ñ en EDIT", "format", "EDIT", "nombre_accion_format_ko", "Formato invalido"),
   Array("accion", "nombre_accion", "input", 14, "cumple formato alfabetico con ñ en SEARCH", "format", "SEARCH", "nombre_accion_format_ko", "Formato invalido"),
   Array("accion", "nombre_accion", "input", 15, "es correcto nombre_accion en ADD", "valid", "ADD", true, "Accion correcta"),
   Array("accion", "nombre_accion", "input", 16, "es correcto nombre_accion en EDIT", "valid", "EDIT", true, "Accion correcta"),
   Array("accion", "nombre_accion", "input", 17, "es correcto nombre_accion en SEARCH", "valid", "SEARCH", true, "Accion correcta"),
   Array("accion", "descrip_accion", "input", 18, "cumple tamaño minimo descrip_accion en ADD", "min_size", "ADD", "descrip_accion_min_size_ko", "Descripcion muy corta (min 5)"),
   Array("accion", "descrip_accion", "input", 19, "cumple tamaño minimo descrip_accion en EDIT", "min_size", "EDIT", "descrip_accion_min_size_ko", "Descripcion muy corta (min 5)"),
   Array("accion", "descrip_accion", "input", 20, "cumple tamaño maximo descrip_accion en ADD", "max_size", "ADD", "descrip_accion_max_size_ko", "Descripcion muy larga (max 200)"),
   Array("accion", "descrip_accion", "input", 21, "cumple tamaño maximo descrip_accion en EDIT", "max_size", "EDIT", "descrip_accion_max_size_ko", "Descripcion muy larga (max 200)"),
   Array("accion", "descrip_accion", "input", 22, "cumple tamaño maximo descrip_accion en SEARCH", "max_size", "SEARCH", "descrip_accion_max_size_ko", "Descripcion muy larga (max 200)"),
   Array("accion", "descrip_accion", "input", 23, "cumple formato alfabetico con ñ, espacio y puntuacion en ADD", "format", "ADD", "descrip_accion_format_ko", "Formato invalido"),
   Array("accion", "descrip_accion", "input", 24, "cumple formato alfabetico con ñ, espacio y puntuacion en EDIT", "format", "EDIT", "descrip_accion_format_ko", "Formato invalido"),
   Array("accion", "descrip_accion", "input", 25, "cumple formato alfabetico con ñ, espacio y puntuacion en SEARCH", "format", "SEARCH", "descrip_accion_format_ko", "Formato invalido"),
   Array("accion", "descrip_accion", "input", 26, "es correcto descrip_accion en ADD", "valid", "ADD", true, "Descripcion correcta"),
   Array("accion", "descrip_accion", "input", 27, "es correcto descrip_accion en EDIT", "valid", "EDIT", true, "Descripcion correcta"),
   Array("accion", "descrip_accion", "input", 28, "es correcto descrip_accion en SEARCH", "valid", "SEARCH", true, "Descripcion correcta")
);

/**
 * Batería de pruebas de accion: valores de entrada y resultado esperado por caso.
 * @type {Array<Array>}
 */
let accion_pruebas = Array(
   Array("accion", "id_accion", 1, 1, "ADD", {"id_accion":-1}, "id_accion_min_size_ko"),
   Array("accion", "id_accion", 2, 2, "EDIT", {"id_accion":-1}, "id_accion_min_size_ko"),
   Array("accion", "id_accion", 3, 3, "ADD", {"id_accion":999999999999}, "id_accion_max_size_ko"),
   Array("accion", "id_accion", 4, 4, "EDIT", {"id_accion":999999999999}, "id_accion_max_size_ko"),
   Array("accion", "id_accion", 5, 5, "ADD", {"id_accion":3}, true),
   Array("accion", "id_accion", 6, 6, "EDIT", {"id_accion":3}, true),
   Array("accion", "nombre_accion", 7, 7, "ADD", {"nombre_accion":"act"}, "nombre_accion_min_size_ko"),
   Array("accion", "nombre_accion", 8, 8, "EDIT", {"nombre_accion":"act"}, "nombre_accion_min_size_ko"),
   Array("accion", "nombre_accion", 9, 9, "ADD", {"nombre_accion":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"}, "nombre_accion_max_size_ko"),
   Array("accion", "nombre_accion", 10, 10, "EDIT", {"nombre_accion":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"}, "nombre_accion_max_size_ko"),
   Array("accion", "nombre_accion", 11, 11, "SEARCH", {"nombre_accion":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"}, "nombre_accion_max_size_ko"),
   Array("accion", "nombre_accion", 12, 12, "ADD", {"nombre_accion":"Añadir123"}, "nombre_accion_format_ko"),
   Array("accion", "nombre_accion", 13, 13, "EDIT", {"nombre_accion":"Añadir123"}, "nombre_accion_format_ko"),
   Array("accion", "nombre_accion", 14, 14, "SEARCH", {"nombre_accion":"Añadir123"}, "nombre_accion_format_ko"),
   Array("accion", "nombre_accion", 15, 15, "ADD", {"nombre_accion":"Coñsultar"}, true),
   Array("accion", "nombre_accion", 16, 16, "EDIT", {"nombre_accion":"Coñsultar"}, true),
   Array("accion", "nombre_accion", 17, 17, "SEARCH", {"nombre_accion":"Coñsultar"}, true),
   Array("accion", "descrip_accion", 18, 18, "ADD", {"descrip_accion":"desc"}, "descrip_accion_min_size_ko"),
   Array("accion", "descrip_accion", 19, 19, "EDIT", {"descrip_accion":"desc"}, "descrip_accion_min_size_ko"),
   Array("accion", "descrip_accion", 20, 20, "ADD", {"descrip_accion":"ddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd"}, "descrip_accion_max_size_ko"),
   Array("accion", "descrip_accion", 21, 21, "EDIT", {"descrip_accion":"ddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd"}, "descrip_accion_max_size_ko"),
   Array("accion", "descrip_accion", 22, 22, "SEARCH", {"descrip_accion":"ddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd"}, "descrip_accion_max_size_ko"),
   Array("accion", "descrip_accion", 23, 23, "ADD", {"descrip_accion":"Accion_123_fail"}, "descrip_accion_format_ko"),
   Array("accion", "descrip_accion", 24, 24, "EDIT", {"descrip_accion":"Accion_123_fail"}, "descrip_accion_format_ko"),
   Array("accion", "descrip_accion", 25, 25, "SEARCH", {"descrip_accion":"Accion_123_fail"}, "descrip_accion_format_ko"),
   Array("accion", "descrip_accion", 26, 26, "ADD", {"descrip_accion":"Ejecuta la validacion y guardado con ñ."}, true),
   Array("accion", "descrip_accion", 27, 27, "EDIT", {"descrip_accion":"Ejecuta la validacion y guardado con ñ."}, true),
   Array("accion", "descrip_accion", 28, 28, "SEARCH", {"descrip_accion":"Ejecuta la validacion y guardado con ñ."}, true)
);
