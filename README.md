# chxtv-apps

Catálogo de aplicaciones web de [ChxTV-OS](https://github.com/chxchx-dev/ChxTV-OS).

Cada app es una carpeta en `apps/<id>/` con `app.ini` y, opcionalmente, `style.css` y `script.js`.
`catalog.json` lista cada archivo con su tamaño y SHA-256, y `catalog.json.sig` es su firma Ed25519.
La TV rechaza cualquier cambio que no esté firmado con la clave privada, que **no** está en este repositorio.

## Publicar un cambio

1. Edita la app y sube `version` en su `app.ini` (obligatorio si cambió algo).
2. Desde ChxTV-OS: `make publish-apps` (firma el catálogo en `../chxtv-apps`).
3. Haz commit y push de todo junto.

No edites `catalog.json` a mano: la firma dejaría de coincidir.
