/**
 * Definiciones de los tests de la entidad rol: campo, tipo de test, acción y resultado esperado.
 * @type {Array<Array>}
 */
let rol_def_tests = Array(
   Array("rol", "id_rol", "input", 1, "cumple tamaño numerico minimo id_rol en ADD", "min_size", "ADD", "id_rol_min_size_ko", "Minimo 1"),
   Array("rol", "id_rol", "input", 2, "cumple tamaño numerico minimo id_rol en EDIT", "min_size", "EDIT", "id_rol_min_size_ko", "Minimo 1"),
   Array("rol", "id_rol", "input", 3, "cumple tamaño numerico maximo id_rol en ADD", "max_size", "ADD", "id_rol_max_size_ko", "Maximo 11"),
   Array("rol", "id_rol", "input", 4, "cumple tamaño numerico maximo id_rol en EDIT", "max_size", "EDIT", "id_rol_max_size_ko", "Maximo 11"),
   Array("rol", "id_rol", "input", 5, "cumple tamaño numerico maximo id_rol en SEARCH", "max_size", "SEARCH", "id_rol_max_size_ko", "Maximo 11"),
   Array("rol", "id_rol", "input", 6, "es correcto id_rol en ADD", "valid", "ADD", true, "ID rol correcto"),
   Array("rol", "id_rol", "input", 7, "es correcto id_rol en EDIT", "valid", "EDIT", true, "ID rol correcto"),
   Array("rol", "id_rol", "input", 8, "es correcto id_rol en SEARCH", "valid", "SEARCH", true, "ID rol correcto"),
   Array("rol", "rol_name", "input", 9, "cumple tamaño minimo rol_name en ADD", "min_size", "ADD", "rol_name_min_size_ko", "Nombre muy corto (min 5)"),
   Array("rol", "rol_name", "input", 10, "cumple tamaño minimo rol_name en EDIT", "min_size", "EDIT", "rol_name_min_size_ko", "Nombre muy corto (min 5)"),
   Array("rol", "rol_name", "input", 11, "cumple tamaño maximo rol_name en ADD", "max_size", "ADD", "rol_name_max_size_ko", "Nombre muy largo (max 48)"),
   Array("rol", "rol_name", "input", 12, "cumple tamaño maximo rol_name en EDIT", "max_size", "EDIT", "rol_name_max_size_ko", "Nombre muy largo (max 48)"),
   Array("rol", "rol_name", "input", 13, "cumple tamaño maximo rol_name en SEARCH", "max_size", "SEARCH", "rol_name_max_size_ko", "Nombre muy largo (max 48)"),
   Array("rol", "rol_name", "input", 14, "cumple formato alfabetico en ADD", "format", "ADD", "rol_name_format_ko", "Formato invalido"),
   Array("rol", "rol_name", "input", 15, "cumple formato alfabetico en EDIT", "format", "EDIT", "rol_name_format_ko", "Formato invalido"),
   Array("rol", "rol_name", "input", 16, "es correcto rol_name en ADD", "valid", "ADD", true, "Rol name correcto"),
   Array("rol", "rol_name", "input", 17, "es correcto rol_name en EDIT", "valid", "EDIT", true, "Rol name correcto"),
   Array("rol", "rol_name", "input", 18, "es correcto rol_name en SEARCH", "valid", "SEARCH", true, "Rol name correcto"),
   Array("rol", "rol_description", "input", 19, "cumple tamaño minimo rol_description en ADD", "min_size", "ADD", "rol_description_min_size_ko", "Descripcion muy corta (min 5)"),
   Array("rol", "rol_description", "input", 20, "cumple tamaño minimo rol_description en EDIT", "min_size", "EDIT", "rol_description_min_size_ko", "Descripcion muy corta (min 5)"),
   Array("rol", "rol_description", "input", 21, "cumple tamaño maximo rol_description en ADD", "max_size", "ADD", "rol_description_max_size_ko", "Descripcion muy larga (max 200)"),
   Array("rol", "rol_description", "input", 22, "cumple tamaño maximo rol_description en EDIT", "max_size", "EDIT", "rol_description_max_size_ko", "Descripcion muy larga (max 200)"),
   Array("rol", "rol_description", "input", 23, "cumple tamaño maximo rol_description en SEARCH", "max_size", "SEARCH", "rol_description_max_size_ko", "Descripcion muy larga (max 200)"),
   Array("rol", "rol_description", "input", 24, "cumple formato alfabetico con ñ, espacio y puntuacion en ADD", "format", "ADD", "rol_description_format_ko", "Formato invalido"),
   Array("rol", "rol_description", "input", 25, "cumple formato alfabetico con ñ, espacio y puntuacion en EDIT", "format", "EDIT", "rol_description_format_ko", "Formato invalido"),
   Array("rol", "rol_description", "input", 26, "es correcto rol_description en ADD", "valid", "ADD", true, "Descripcion correcta"),
   Array("rol", "rol_description", "input", 27, "es correcto rol_description en EDIT", "valid", "EDIT", true, "Descripcion correcta"),
   Array("rol", "rol_description", "input", 28, "es correcto rol_description en SEARCH", "valid", "SEARCH", true, "Descripcion correcta")
);

/**
 * Batería de pruebas de rol: valores de entrada y resultado esperado por caso.
 * @type {Array<Array>}
 */
let rol_pruebas = Array(
   Array("rol", "id_rol", 1, 1, "ADD", {"id_rol":-1}, "id_rol_min_size_ko"),
   Array("rol", "id_rol", 2, 2, "EDIT", {"id_rol":-1}, "id_rol_min_size_ko"),
   Array("rol", "id_rol", 3, 3, "ADD", {"id_rol":999999999999}, "id_rol_max_size_ko"),
   Array("rol", "id_rol", 4, 4, "EDIT", {"id_rol":999999999999}, "id_rol_max_size_ko"),
   Array("rol", "id_rol", 5, 5, "SEARCH", {"id_rol":999999999999}, "id_rol_max_size_ko"),
   Array("rol", "id_rol", 6, 6, "ADD", {"id_rol":5}, true),
   Array("rol", "id_rol", 7, 7, "EDIT", {"id_rol":5}, true),
   Array("rol", "id_rol", 8, 8, "SEARCH", {"id_rol":5}, true),
   Array("rol", "rol_name", 9, 9, "ADD", {"rol_name":"rol"}, "rol_name_min_size_ko"),
   Array("rol", "rol_name", 10, 10, "EDIT", {"rol_name":"rol"}, "rol_name_min_size_ko"),
   Array("rol", "rol_name", 11, 11, "ADD", {"rol_name":"rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr"}, "rol_name_max_size_ko"),
   Array("rol", "rol_name", 12, 12, "EDIT", {"rol_name":"rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr"}, "rol_name_max_size_ko"),
   Array("rol", "rol_name", 13, 13, "SEARCH", {"rol_name":"rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr"}, "rol_name_max_size_ko"),
   Array("rol", "rol_name", 14, 14, "ADD", {"rol_name":"Admin123"}, "rol_name_format_ko"),
   Array("rol", "rol_name", 15, 15, "EDIT", {"rol_name":"Admin123"}, "rol_name_format_ko"),
   Array("rol", "rol_name", 16, 16, "ADD", {"rol_name":"Supervisor"}, true),
   Array("rol", "rol_name", 17, 17, "EDIT", {"rol_name":"Supervisor"}, true),
   Array("rol", "rol_name", 18, 18, "SEARCH", {"rol_name":"Supervisor"}, true),
   Array("rol", "rol_description", 19, 19, "ADD", {"rol_description":"desc"}, "rol_description_min_size_ko"),
   Array("rol", "rol_description", 20, 20, "EDIT", {"rol_description":"desc"}, "rol_description_min_size_ko"),
   Array("rol", "rol_description", 21, 21, "ADD", {"rol_description":"ddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd"}, "rol_description_max_size_ko"),
   Array("rol", "rol_description", 22, 22, "EDIT", {"rol_description":"ddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd"}, "rol_description_max_size_ko"),
   Array("rol", "rol_description", 23, 23, "SEARCH", {"rol_description":"ddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd"}, "rol_description_max_size_ko"),
   Array("rol", "rol_description", 24, 24, "ADD", {"rol_description":"Rol_123_invalid"}, "rol_description_format_ko"),
   Array("rol", "rol_description", 25, 25, "EDIT", {"rol_description":"Rol_123_invalid"}, "rol_description_format_ko"),
   Array("rol", "rol_description", 26, 26, "ADD", {"rol_description":"Permisos de ediciÓn y consulta mas ñ."}, true),
   Array("rol", "rol_description", 27, 27, "EDIT", {"rol_description":"Permisos de ediciÓn y consulta mas ñ."}, true),
   Array("rol", "rol_description", 28, 28, "SEARCH", {"rol_description":"Permisos de ediciÓn y consulta mas ñ."}, true)
);
