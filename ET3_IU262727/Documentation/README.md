# Documentación ET3

Documentación HTML generada con **JSDoc** a partir de los comentarios del código de la interfaz.

## Cómo verla

- Abre `index.html` en el navegador, o
- pulsa **F1** dentro de la aplicación: se abre esta documentación en una pestaña nueva.

## Cómo regenerarla

Desde el directorio `ET3_IU262727/`:

```sh
npx --yes jsdoc -c Documentation/jsdoc.conf.json -d Documentation
```

El HTML generado (`index.html`, `global.html`, `*.html`, `scripts/`, `styles/`, `fonts/`) se
sobrescribe en cada regeneración: no lo edites a mano. Los cambios van siempre en los
comentarios JSDoc del código fuente.

La documentación incluye solo las entidades principales (las 7 que el menú muestra
siempre) y el código compartido; las entidades que quedan tras "Mostrar más" y los
ficheros `_tests.js` se excluyen en `jsdoc.conf.json` (`source.exclude` y
`source.excludePattern`).
