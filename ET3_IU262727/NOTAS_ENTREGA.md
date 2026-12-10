# Notas de la entrega ET3

Estado de la comprobación del proyecto contra `DefinicionEntrega26_27_ET3_Beta.pdf`
y las aclaraciones de `ConverscionesET3.md`.

## Comprobado y en verde

- Arranque real de la página servida por HTTP (jsdom): menú dinámico con las 24
  entidades, instanciación de una entidad normal (`area`) y de una entidad **solo
  estructura** (clase general por fallback).
- Campos de formulario: `input`, `textarea`, `select` simple y múltiple,
  `radio` y `checkbox` simple y múltiple (valor espejo, validación y `FormData`).
- Validaciones por campo y por acción, incluida la personalizada en **SEARCH**
  (aclaración del profesor), y submit por acción.
- Multiidioma ES/EN con sufijos admitidos `-ES`/`-EN` y `_ES`/`_EN`.
- `node --check` correcto en todos los `.js` del proyecto.
- `entidad_estructura.js` documentado y `estructura_nombreentidad` eliminado.
- `API.html` generado desde el JSDoc (`node generar_api.js`).
- `Documentation/` regenerado con JSDoc:
  `npx --yes jsdoc -c Documentation/jsdoc.conf.json -d Documentation`
- `IU.css` contiene todas las reglas de estilo (única hoja cargada).

## Interpretaciones (revisadas)

1. **"La clase general que se instancia en el onload"**
   El arranque se hace en un script al final del `body` (equivale a
   `DOMContentLoaded`), no en el evento `onload`. La aclaración del profesor
   concreta el requisito como "todas las clases generales en el index y los
   ficheros de entidades cargados dinámicamente", que sí se cumple. Se mantiene
   el arranque inmediato porque esperar al `onload` retrasaría la interfaz si
   algún recurso externo tarda.

2. **Menú dinámico**
   El menú se construye a partir de `app/indice_entidades.js`, un manifest
   generado por `node generar_indice.js`, que es quien lee el directorio `app/`.
   En el navegador no hay acceso al sistema de ficheros; el manifest es la
   lectura del directorio hecha en tiempo de construcción. Si se añade una
   entidad, hay que regenerar el manifest.

3. **Estructuras con claves extendidas**
   Algunas estructuras añaden claves opcionales (`label`, `columnasamostrar`,
   `mostrarespecial`, `is_fk`, `reference_entity`, `option_label`). El motor
   funciona también con el formato oficial mínimo (probado: `entity` +
   `attributes` con `html`/`db`/`rules.validations`); las claves extra solo
   completan información de muestra y relaciones. Pendiente de revisar si el
   enunciado ampliado considera esas claves parte de la estructura oficial.

## Pendiente del usuario

- **Datos reales del equipo** en `ET3_Datos_IU262727.js` (`def_datos_IU262727`):
  nombre del equipo, alumnos, DNI y horas dedicadas. Ahora hay valores
  `COMPLETAR`; el criterio de horas es obligatorio.
- **Empaquetado final**: `ET3_<NombreEquipo>/CODIGO/...` comprimido en
  `ET3_<NombreEquipo>.rar`. En esta máquina no hay WinRAR (solo 7-Zip, que no
  genera RAR). El staging verificado está en
  `C:\Users\ncado\AppData\Local\Temp\opencode\entrega` (con un `.zip` de vista
  previa).
- Confirmar el nombre real del equipo (aquí se usó `IU262727`, el de la carpeta).

## Regenerar

```sh
node generar_indice.js   # manifest y menú desde app/
node generar_api.js      # API.html desde el JSDoc
npx --yes jsdoc -c Documentation/jsdoc.conf.json -d Documentation
```
