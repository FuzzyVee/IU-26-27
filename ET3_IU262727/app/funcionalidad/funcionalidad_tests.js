/**
 * Definiciones de los tests de la entidad funcionalidad: campo, tipo de test, acción y resultado esperado.
 * @type {Array<Array>}
 */
let funcionalidad_def_tests = Array(
   Array("funcionalidad", "id_funcionalidad", "input", 1, "cumple tamaño numerico minimo id_funcionalidad en ADD", "min_size", "ADD", "id_funcionalidad_min_size_ko", "Minimo 1"),
   Array("funcionalidad", "id_funcionalidad", "input", 2, "cumple tamaño numerico minimo id_funcionalidad en EDIT", "min_size", "EDIT", "id_funcionalidad_min_size_ko", "Minimo 1"),
   Array("funcionalidad", "id_funcionalidad", "input", 3, "cumple tamaño numerico maximo id_funcionalidad en ADD", "max_size", "ADD", "id_funcionalidad_max_size_ko", "Maximo 11"),
   Array("funcionalidad", "id_funcionalidad", "input", 4, "cumple tamaño numerico maximo id_funcionalidad en EDIT", "max_size", "EDIT", "id_funcionalidad_max_size_ko", "Maximo 11"),
   Array("funcionalidad", "id_funcionalidad", "input", 5, "cumple tamaño numerico maximo id_funcionalidad en SEARCH", "max_size", "SEARCH", "id_funcionalidad_max_size_ko", "Maximo 11"),
   Array("funcionalidad", "id_funcionalidad", "input", 6, "es correcto id_funcionalidad en ADD", "valid", "ADD", true, "ID funcionalidad correcto"),
   Array("funcionalidad", "id_funcionalidad", "input", 7, "es correcto id_funcionalidad en EDIT", "valid", "EDIT", true, "ID funcionalidad correcto"),
   Array("funcionalidad", "id_funcionalidad", "input", 8, "es correcto id_funcionalidad en SEARCH", "valid", "SEARCH", true, "ID funcionalidad correcto"),
   Array("funcionalidad", "nombre_funcionalidad", "input", 9, "cumple tamaño minimo nombre_funcionalidad en ADD", "min_size", "ADD", "nombre_funcionalidad_min_size_ko", "Nombre muy corto (min 5)"),
   Array("funcionalidad", "nombre_funcionalidad", "input", 10, "cumple tamaño minimo nombre_funcionalidad en EDIT", "min_size", "EDIT", "nombre_funcionalidad_min_size_ko", "Nombre muy corto (min 5)"),
   Array("funcionalidad", "nombre_funcionalidad", "input", 11, "cumple tamaño maximo nombre_funcionalidad en ADD", "max_size", "ADD", "nombre_funcionalidad_max_size_ko", "Nombre muy largo (max 48)"),
   Array("funcionalidad", "nombre_funcionalidad", "input", 12, "cumple tamaño maximo nombre_funcionalidad en EDIT", "max_size", "EDIT", "nombre_funcionalidad_max_size_ko", "Nombre muy largo (max 48)"),
   Array("funcionalidad", "nombre_funcionalidad", "input", 13, "cumple tamaño maximo nombre_funcionalidad en SEARCH", "max_size", "SEARCH", "nombre_funcionalidad_max_size_ko", "Nombre muy largo (max 48)"),
   Array("funcionalidad", "nombre_funcionalidad", "input", 14, "cumple formato alfabetico con ñ en ADD", "format", "ADD", "nombre_funcionalidad_format_ko", "Formato invalido"),
   Array("funcionalidad", "nombre_funcionalidad", "input", 15, "cumple formato alfabetico con ñ en EDIT", "format", "EDIT", "nombre_funcionalidad_format_ko", "Formato invalido"),
   Array("funcionalidad", "nombre_funcionalidad", "input", 16, "cumple formato alfabetico con ñ en SEARCH", "format", "SEARCH", "nombre_funcionalidad_format_ko", "Formato invalido"),
   Array("funcionalidad", "nombre_funcionalidad", "input", 17, "es correcto nombre_funcionalidad en ADD", "valid", "ADD", true, "Funcionalidad correcta"),
   Array("funcionalidad", "nombre_funcionalidad", "input", 18, "es correcto nombre_funcionalidad en EDIT", "valid", "EDIT", true, "Funcionalidad correcta"),
   Array("funcionalidad", "nombre_funcionalidad", "input", 19, "es correcto nombre_funcionalidad en SEARCH", "valid", "SEARCH", true, "Funcionalidad correcta"),
   Array("funcionalidad", "descrip_funcionalidad", "input", 20, "cumple tamaño minimo descrip_funcionalidad en ADD", "min_size", "ADD", "descrip_funcionalidad_min_size_ko", "Descripcion muy corta (min 5)"),
   Array("funcionalidad", "descrip_funcionalidad", "input", 21, "cumple tamaño minimo descrip_funcionalidad en EDIT", "min_size", "EDIT", "descrip_funcionalidad_min_size_ko", "Descripcion muy corta (min 5)"),
   Array("funcionalidad", "descrip_funcionalidad", "input", 22, "cumple tamaño maximo descrip_funcionalidad en ADD", "max_size", "ADD", "descrip_funcionalidad_max_size_ko", "Descripcion muy larga (max 200)"),
   Array("funcionalidad", "descrip_funcionalidad", "input", 23, "cumple tamaño maximo descrip_funcionalidad en EDIT", "max_size", "EDIT", "descrip_funcionalidad_max_size_ko", "Descripcion muy larga (max 200)"),
   Array("funcionalidad", "descrip_funcionalidad", "input", 24, "cumple tamaño maximo descrip_funcionalidad en SEARCH", "max_size", "SEARCH", "descrip_funcionalidad_max_size_ko", "Descripcion muy larga (max 200)"),
   Array("funcionalidad", "descrip_funcionalidad", "input", 25, "cumple formato alfabetico con ñ, espacio y puntuacion en ADD", "format", "ADD", "descrip_funcionalidad_format_ko", "Formato invalido"),
   Array("funcionalidad", "descrip_funcionalidad", "input", 26, "cumple formato alfabetico con ñ, espacio y puntuacion en EDIT", "format", "EDIT", "descrip_funcionalidad_format_ko", "Formato invalido"),
   Array("funcionalidad", "descrip_funcionalidad", "input", 27, "cumple formato alfabetico con ñ, espacio y puntuacion en SEARCH", "format", "SEARCH", "descrip_funcionalidad_format_ko", "Formato invalido"),
   Array("funcionalidad", "descrip_funcionalidad", "input", 28, "es correcto descrip_funcionalidad en ADD", "valid", "ADD", true, "Descripcion correcta"),
   Array("funcionalidad", "descrip_funcionalidad", "input", 29, "es correcto descrip_funcionalidad en EDIT", "valid", "EDIT", true, "Descripcion correcta"),
   Array("funcionalidad", "descrip_funcionalidad", "input", 30, "es correcto descrip_funcionalidad en SEARCH", "valid", "SEARCH", true, "Descripcion correcta")
);

/**
 * Batería de pruebas de funcionalidad: valores de entrada y resultado esperado por caso.
 * @type {Array<Array>}
 */
let funcionalidad_pruebas = Array(
   Array("funcionalidad", "id_funcionalidad", 1, 1, "ADD", {"id_funcionalidad":-1}, "id_funcionalidad_min_size_ko"),
   Array("funcionalidad", "id_funcionalidad", 2, 2, "EDIT", {"id_funcionalidad":-1}, "id_funcionalidad_min_size_ko"),
   Array("funcionalidad", "id_funcionalidad", 3, 3, "ADD", {"id_funcionalidad":999999999999}, "id_funcionalidad_max_size_ko"),
   Array("funcionalidad", "id_funcionalidad", 4, 4, "EDIT", {"id_funcionalidad":999999999999}, "id_funcionalidad_max_size_ko"),
   Array("funcionalidad", "id_funcionalidad", 5, 5, "SEARCH", {"id_funcionalidad":999999999999}, "id_funcionalidad_max_size_ko"),
   Array("funcionalidad", "id_funcionalidad", 6, 6, "ADD", {"id_funcionalidad":2}, true),
   Array("funcionalidad", "id_funcionalidad", 7, 7, "EDIT", {"id_funcionalidad":2}, true),
   Array("funcionalidad", "id_funcionalidad", 8, 8, "SEARCH", {"id_funcionalidad":2}, true),
   Array("funcionalidad", "nombre_funcionalidad", 9, 9, "ADD", {"nombre_funcionalidad":"func"}, "nombre_funcionalidad_min_size_ko"),
   Array("funcionalidad", "nombre_funcionalidad", 10, 10, "EDIT", {"nombre_funcionalidad":"func"}, "nombre_funcionalidad_min_size_ko"),
   Array("funcionalidad", "nombre_funcionalidad", 11, 11, "ADD", {"nombre_funcionalidad":"fffffffffffffffffffffffffffffffffffffffffffffffff"}, "nombre_funcionalidad_max_size_ko"),
   Array("funcionalidad", "nombre_funcionalidad", 12, 12, "EDIT", {"nombre_funcionalidad":"fffffffffffffffffffffffffffffffffffffffffffffffff"}, "nombre_funcionalidad_max_size_ko"),
   Array("funcionalidad", "nombre_funcionalidad", 13, 13, "SEARCH", {"nombre_funcionalidad":"fffffffffffffffffffffffffffffffffffffffffffffffff"}, "nombre_funcionalidad_max_size_ko"),
   Array("funcionalidad", "nombre_funcionalidad", 14, 14, "ADD", {"nombre_funcionalidad":"Gestion123"}, "nombre_funcionalidad_format_ko"),
   Array("funcionalidad", "nombre_funcionalidad", 15, 15, "EDIT", {"nombre_funcionalidad":"Gestion123"}, "nombre_funcionalidad_format_ko"),
   Array("funcionalidad", "nombre_funcionalidad", 16, 16, "SEARCH", {"nombre_funcionalidad":"Gestion123"}, "nombre_funcionalidad_format_ko"),
   Array("funcionalidad", "nombre_funcionalidad", 17, 17, "ADD", {"nombre_funcionalidad":"Estadisticas"}, true),
   Array("funcionalidad", "nombre_funcionalidad", 18, 18, "EDIT", {"nombre_funcionalidad":"Estadisticas"}, true),
   Array("funcionalidad", "nombre_funcionalidad", 19, 19, "SEARCH", {"nombre_funcionalidad":"Estadisticas"}, true),
   Array("funcionalidad", "descrip_funcionalidad", 20, 20, "ADD", {"descrip_funcionalidad":"desc"}, "descrip_funcionalidad_min_size_ko"),
   Array("funcionalidad", "descrip_funcionalidad", 21, 21, "EDIT", {"descrip_funcionalidad":"desc"}, "descrip_funcionalidad_min_size_ko"),
   Array("funcionalidad", "descrip_funcionalidad", 22, 22, "ADD", {"descrip_funcionalidad":"fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"}, "descrip_funcionalidad_max_size_ko"),
   Array("funcionalidad", "descrip_funcionalidad", 23, 23, "EDIT", {"descrip_funcionalidad":"fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"}, "descrip_funcionalidad_max_size_ko"),
   Array("funcionalidad", "descrip_funcionalidad", 24, 24, "SEARCH", {"descrip_funcionalidad":"fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"}, "descrip_funcionalidad_max_size_ko"),
   Array("funcionalidad", "descrip_funcionalidad", 25, 25, "ADD", {"descrip_funcionalidad":"Modulo_123_bad"}, "descrip_funcionalidad_format_ko"),
   Array("funcionalidad", "descrip_funcionalidad", 26, 26, "EDIT", {"descrip_funcionalidad":"Modulo_123_bad"}, "descrip_funcionalidad_format_ko"),
   Array("funcionalidad", "descrip_funcionalidad", 27, 27, "SEARCH", {"descrip_funcionalidad":"Modulo_123_bad"}, "descrip_funcionalidad_format_ko"),
   Array("funcionalidad", "descrip_funcionalidad", 28, 28, "ADD", {"descrip_funcionalidad":"Control de acceso y permisos, con ñ."}, true),
   Array("funcionalidad", "descrip_funcionalidad", 29, 29, "EDIT", {"descrip_funcionalidad":"Control de acceso y permisos, con ñ."}, true),
   Array("funcionalidad", "descrip_funcionalidad", 30, 30, "SEARCH", {"descrip_funcionalidad":"Control de acceso y permisos, con ñ."}, true)
);
