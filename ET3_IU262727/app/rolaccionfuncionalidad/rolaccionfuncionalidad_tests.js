/**
 * Definiciones de los tests de la entidad rolaccionfuncionalidad: campo, tipo de test, acción y resultado esperado.
 * @type {Array<Array>}
 */
let rolaccionfuncionalidad_def_tests = Array(
   Array("rolaccionfuncionalidad", "id_rol", "select", 1, "cumple tamaño numerico minimo id_rol en ADD", "min_size", "ADD", "id_rol_min_size_ko", "Minimo 1"),
   Array("rolaccionfuncionalidad", "id_rol", "select", 2, "cumple tamaño numerico minimo id_rol en EDIT", "min_size", "EDIT", "id_rol_min_size_ko", "Minimo 1"),
   Array("rolaccionfuncionalidad", "id_rol", "select", 3, "cumple tamaño numerico maximo id_rol en ADD", "max_size", "ADD", "id_rol_max_size_ko", "Maximo 11"),
   Array("rolaccionfuncionalidad", "id_rol", "select", 4, "cumple tamaño numerico maximo id_rol en EDIT", "max_size", "EDIT", "id_rol_max_size_ko", "Maximo 11"),
   Array("rolaccionfuncionalidad", "id_rol", "select", 5, "cumple tamaño numerico maximo id_rol en SEARCH", "max_size", "SEARCH", "id_rol_max_size_ko", "Maximo 11"),
   Array("rolaccionfuncionalidad", "id_rol", "select", 6, "es correcto id_rol en ADD", "valid", "ADD", true, "ID rol correcto"),
   Array("rolaccionfuncionalidad", "id_rol", "select", 7, "es correcto id_rol en EDIT", "valid", "EDIT", true, "ID rol correcto"),
   Array("rolaccionfuncionalidad", "id_rol", "select", 8, "es correcto id_rol en SEARCH", "valid", "SEARCH", true, "ID rol correcto"),
   Array("rolaccionfuncionalidad", "id_funcionalidad", "select", 9, "cumple tamaño numerico minimo id_funcionalidad en ADD", "min_size", "ADD", "id_funcionalidad_min_size_ko", "Minimo 1"),
   Array("rolaccionfuncionalidad", "id_funcionalidad", "select", 10, "cumple tamaño numerico minimo id_funcionalidad en EDIT", "min_size", "EDIT", "id_funcionalidad_min_size_ko", "Minimo 1"),
   Array("rolaccionfuncionalidad", "id_funcionalidad", "select", 11, "cumple tamaño numerico maximo id_funcionalidad en ADD", "max_size", "ADD", "id_funcionalidad_max_size_ko", "Maximo 11"),
   Array("rolaccionfuncionalidad", "id_funcionalidad", "select", 12, "cumple tamaño numerico maximo id_funcionalidad en EDIT", "max_size", "EDIT", "id_funcionalidad_max_size_ko", "Maximo 11"),
   Array("rolaccionfuncionalidad", "id_funcionalidad", "select", 13, "cumple tamaño numerico maximo id_funcionalidad en SEARCH", "max_size", "SEARCH", "id_funcionalidad_max_size_ko", "Maximo 11"),
   Array("rolaccionfuncionalidad", "id_funcionalidad", "select", 14, "es correcto id_funcionalidad en ADD", "valid", "ADD", true, "ID funcionalidad correcto"),
   Array("rolaccionfuncionalidad", "id_funcionalidad", "select", 15, "es correcto id_funcionalidad en EDIT", "valid", "EDIT", true, "ID funcionalidad correcto"),
   Array("rolaccionfuncionalidad", "id_funcionalidad", "select", 16, "es correcto id_funcionalidad en SEARCH", "valid", "SEARCH", true, "ID funcionalidad correcto"),
   Array("rolaccionfuncionalidad", "id_accion", "select", 17, "cumple tamaño numerico minimo id_accion en ADD", "min_size", "ADD", "id_accion_min_size_ko", "Minimo 1"),
   Array("rolaccionfuncionalidad", "id_accion", "select", 18, "cumple tamaño numerico minimo id_accion en EDIT", "min_size", "EDIT", "id_accion_min_size_ko", "Minimo 1"),
   Array("rolaccionfuncionalidad", "id_accion", "select", 19, "cumple tamaño numerico maximo id_accion en ADD", "max_size", "ADD", "id_accion_max_size_ko", "Maximo 11"),
   Array("rolaccionfuncionalidad", "id_accion", "select", 20, "cumple tamaño numerico maximo id_accion en EDIT", "max_size", "EDIT", "id_accion_max_size_ko", "Maximo 11"),
   Array("rolaccionfuncionalidad", "id_accion", "select", 21, "cumple tamaño numerico maximo id_accion en SEARCH", "max_size", "SEARCH", "id_accion_max_size_ko", "Maximo 11"),
   Array("rolaccionfuncionalidad", "id_accion", "select", 22, "es correcto id_accion en ADD", "valid", "ADD", true, "ID accion correcto"),
   Array("rolaccionfuncionalidad", "id_accion", "select", 23, "es correcto id_accion en EDIT", "valid", "EDIT", true, "ID accion correcto"),
   Array("rolaccionfuncionalidad", "id_accion", "select", 24, "es correcto id_accion en SEARCH", "valid", "SEARCH", true, "ID accion correcto")
);

/**
 * Batería de pruebas de rolaccionfuncionalidad: valores de entrada y resultado esperado por caso.
 * @type {Array<Array>}
 */
let rolaccionfuncionalidad_pruebas = Array(
   Array("rolaccionfuncionalidad", "id_rol", 1, 1, "ADD", {"id_rol":-1}, "id_rol_min_size_ko"),
   Array("rolaccionfuncionalidad", "id_rol", 2, 2, "EDIT", {"id_rol":-1}, "id_rol_min_size_ko"),
   Array("rolaccionfuncionalidad", "id_rol", 3, 3, "ADD", {"id_rol":999999999999}, "id_rol_max_size_ko"),
   Array("rolaccionfuncionalidad", "id_rol", 4, 4, "EDIT", {"id_rol":999999999999}, "id_rol_max_size_ko"),
   Array("rolaccionfuncionalidad", "id_rol", 5, 5, "SEARCH", {"id_rol":999999999999}, "id_rol_max_size_ko"),
   Array("rolaccionfuncionalidad", "id_rol", 6, 6, "ADD", {"id_rol":2}, true),
   Array("rolaccionfuncionalidad", "id_rol", 7, 7, "EDIT", {"id_rol":2}, true),
   Array("rolaccionfuncionalidad", "id_rol", 8, 8, "SEARCH", {"id_rol":2}, true),
   Array("rolaccionfuncionalidad", "id_funcionalidad", 9, 9, "ADD", {"id_funcionalidad":-1}, "id_funcionalidad_min_size_ko"),
   Array("rolaccionfuncionalidad", "id_funcionalidad", 10, 10, "EDIT", {"id_funcionalidad":-1}, "id_funcionalidad_min_size_ko"),
   Array("rolaccionfuncionalidad", "id_funcionalidad", 11, 11, "ADD", {"id_funcionalidad":999999999999}, "id_funcionalidad_max_size_ko"),
   Array("rolaccionfuncionalidad", "id_funcionalidad", 12, 12, "EDIT", {"id_funcionalidad":999999999999}, "id_funcionalidad_max_size_ko"),
   Array("rolaccionfuncionalidad", "id_funcionalidad", 13, 13, "SEARCH", {"id_funcionalidad":999999999999}, "id_funcionalidad_max_size_ko"),
   Array("rolaccionfuncionalidad", "id_funcionalidad", 14, 14, "ADD", {"id_funcionalidad":2}, true),
   Array("rolaccionfuncionalidad", "id_funcionalidad", 15, 15, "EDIT", {"id_funcionalidad":2}, true),
   Array("rolaccionfuncionalidad", "id_funcionalidad", 16, 16, "SEARCH", {"id_funcionalidad":2}, true),
   Array("rolaccionfuncionalidad", "id_accion", 17, 17, "ADD", {"id_accion":-1}, "id_accion_min_size_ko"),
   Array("rolaccionfuncionalidad", "id_accion", 18, 18, "EDIT", {"id_accion":-1}, "id_accion_min_size_ko"),
   Array("rolaccionfuncionalidad", "id_accion", 19, 19, "ADD", {"id_accion":999999999999}, "id_accion_max_size_ko"),
   Array("rolaccionfuncionalidad", "id_accion", 20, 20, "EDIT", {"id_accion":999999999999}, "id_accion_max_size_ko"),
   Array("rolaccionfuncionalidad", "id_accion", 21, 21, "SEARCH", {"id_accion":999999999999}, "id_accion_max_size_ko"),
   Array("rolaccionfuncionalidad", "id_accion", 22, 22, "ADD", {"id_accion":2}, true),
   Array("rolaccionfuncionalidad", "id_accion", 23, 23, "EDIT", {"id_accion":2}, true),
   Array("rolaccionfuncionalidad", "id_accion", 24, 24, "SEARCH", {"id_accion":2}, true)
);
