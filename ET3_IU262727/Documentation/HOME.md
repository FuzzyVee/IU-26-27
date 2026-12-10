# Documentación de la interfaz

Esta página resume el papel de las piezas principales del código. Cada entidad se
reparte en `estructura_<entidad>.js` (la definición de datos) y `<entidad>_Class.js`
(la clase). El resto se puede consultar en las clases y en la sección Global.

## General_Entity_Class

Es la base común de todas las entidades de la interfaz. Una entidad concreta solo
declara su estructura y hereda de aquí todo el funcionamiento.

- Acepta el formato oficial de `entidad_estructura.js` (`estructura_<entidad>` con
  `entity` y `attributes`) y también el formato antiguo basado en `fields`.
- `fromEstructura()` traduce `attributes` al esquema interno: `html` (control),
  `db` (PK, autoincremento, FK, tipo) y `rules.validations` (reglas por acción).
- `formatearEstructura()` serializa las estructuras en formato compacto (claves
  sin comillas, arrays y objetos pequeños en línea) sin cambiar los datos.
- Conserva la definición original en `entidad.attributes` y la versión interna en
  `entidad.fields`.
- Conecta `EntityHelper`, que es quien aporta formularios, validaciones y acciones.

## EntityHelper

Es el motor que trabaja por debajo de cada entidad.

- Crea `dom`, `validations` y `access_functions`, y enlaza sus métodos en la entidad.
- Genera dinámicamente `<ACCION>_<campo>_validation` y
  `<ACCION>_submit_<entidad>`.
- Construye los formularios ADD, EDIT, SEARCH, DELETE y SHOWCURRENT, la tabla de
  datos y las matrices de relación.
- Resuelve claves foráneas, normaliza datos anidados del backend, formatea fechas y
  gestiona la subida de ficheros.
- `Entity_Dom_fields` extiende las utilidades DOM y `Entity_Test_Data` lanza la
  batería de tests de una entidad.

## EstiloDinamico

Dibuja el fondo animado de puntos sobre un canvas.

- Cada punto guarda una energía que crece al acercarse el ratón y decae con el
  tiempo, dejando una estela luminosa.
- Usa un único `requestAnimationFrame` y tiene en cuenta la densidad de píxeles
  (pantallas retina).
- Se reconstruye al cambiar el tamaño de la ventana y expone `pause()` / `resume()`.

## RegistroEntidades

Es el registro global de clases de entidad y el cargador del menú.

- Lee `app/indice_entidades.js` (generado por `generar_indice.js`): carga primero
  `estructura_<entidad>.js`, después `<entidad>_Class.js` y, si existe, su `_tests.js`.
- Registra cada clase en el menú automáticamente: ningún fichero de entidad se
  registra a mano.
- Construye los botones del menú: las 7 entidades principales se ven siempre y el
  resto queda tras **Mostrar más**.
- **F1** abre esta documentación.

## Relacion_Class

Define las relaciones entre entidades (claves foráneas).

- Una `Relacion` describe origen, campo origen, destino, clave destino y etiqueta
  visible.
- El registro global `Relaciones` comparte esas relaciones entre todas las
  entidades: `para()` busca una relación concreta y `desdeCampo()` la deduce a
  partir de un campo FK.
- Se usa para mostrar nombres legibles en las tablas en lugar de identificadores
  crudos.

## NuevaClase

Panel de creación de clases en caliente (botón **+ Nueva clase** del menú).

- Genera el código inicial a partir de la estructura de la entidad actual.
- Usa CodeMirror como editor, con autocompletado, sangría automática y resaltado.
- Permite descargar la estructura y la clase como dos ficheros `.js` separados, o
  cargarlo todo en tiempo real: `new Function` evalúa el código y `RegistroEntidades`
  registra la clase resultante.
- No necesita WebAssembly: una clase JS debe crearse en JS para poder extender
  `General_Entity_Class` y registrarse en el menú.

## SearchHelper

Utilidades de autocompletado y **búsqueda difusa (fuzzy search)** sobre los `<select>`.

- `normalizeStr()` pasa el texto a minúsculas, elimina acentos y quita espacios sobrantes.
- `flexibleMatch()` compara la consulta con el texto normalizado: la acepta como
  subcadena o exige que aparezcan todas las palabras de la consulta (en cualquier
  orden). Eso es lo que da el comportamiento difuso.
- `attachSelectAutocomplete()` sustituye el select por un campo de texto con
  sugerencias, mantiene el select oculto como fuente de verdad para las validaciones y
  sincroniza el valor entre ambos.
- Soporta navegación con flechas, Enter para elegir, Escape para cerrar y cierre al
  hacer clic fuera.
