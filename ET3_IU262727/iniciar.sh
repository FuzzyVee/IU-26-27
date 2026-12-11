#!/bin/sh
# Arranque normal de ET3: sirve la app y mantiene el manifiesto de entidades
# sincronizado automaticamente con las carpetas de app/ (crear o borrar una
# carpeta actualiza el menu al recargar, sin ejecutar nada a mano).
# Uso: ./iniciar.sh [--port 8765]
cd "$(dirname "$0")" || exit 1
exec node servidor_et3.js "$@"
