# GameStop — Plataforma Web de Intercambio, Venta y Compra (Modelo TO-BE)

Aplicación web tipo **Single Page Application (SPA)** desarrollada en **HTML5, CSS3 y JavaScript puro (Vanilla JS)** para el curso de **Sistemas de Información** (Universidad Peruana Cayetano Heredia). El sistema digitaliza el proceso propuesto (**TO-BE**) de GameStop, permitiendo a los usuarios publicar videojuegos físicos, pasar por una verificación técnica certificada, intercambiar títulos verificados entre jugadores, solicitar ofertas de compra en soles (`S/`) o adquirir juegos de primera y segunda mano.

---

## Identificador de Entrega (Rúbrica de Evaluación)

* **Rama oficial:** `main`
* **Enlace desplegado (GitHub Pages):** `https://sharkusser.github.io/GameStopLatest/`
* **Prototipo en Figma:** `https://www.figma.com/design/tNAt7FeOJgzq9NzKdjFOsW/Sin-t%C3%ADtulo?node-id=0-1&t=5qLXTrd4thKTFovw-1`

---

## Equipo de Desarrollo y División Modular

| Integrante | Rama en GitHub | Archivos asignados | Módulo y responsabilidad |
| :--- | :--- | :--- | :--- |
| **Doménica Pérez** | `feature/domenica-core-ui` | `index.html`, `styles.css`, `app.js`, `assets/` | Estructura semántica SPA, diseño responsivo, enrutador por hash, catálogo inicial y vista `#inicio`. |
| **Carlos Pellanne** | `feature/carlos-registro` | `registro.js` | Formulario de publicación con validaciones, buscador de seguimiento (`#seguimiento`) y verificación física (`#operacion`). |
| **Luis Romero** | `feature/luis-intercambio` | `intercambio.js` | Filtros de catálogo (`#catalogo`), vista `#detalle` y flujo completo de propuestas de intercambio (`#intercambios`). |
| **Erick Huancas** | `feature/erick-venta` | `venta.js` | Flujo de venta alternativa a GameStop (`#venta`), validación de tasación en soles (`S/`) y gestión de compras. |
| **Johan Chara** | `feature/johan-cuentas-datos` | `cuenta.js`, `persistencia.js`, `README.md` | Registro y login con hash SHA-256 (`#cuenta`), control de acceso, persistencia en `localStorage` y documentación. |

---

## Estructura del Proyecto

```text
proyecto-gamestop/
├── index.html          # Estructura principal, navegación y vistas (<section>)
├── styles.css          # Estilos globales, tarjetas, insignias, formularios y responsive
├── app.js              # Catálogo base, variables globales, router por hash y render inicial
├── registro.js         # Validación de publicación, listado de seguimiento y verificación física
├── intercambio.js      # Filtros de catálogo, vista detalle y flujo de intercambios P2P
├── venta.js            # Flujo de venta alternativa en soles (S/) y ciclo de compras
├── persistencia.js     # Validación de esquema y almacenamiento en localStorage por usuario
├── cuenta.js           # Creación de cuentas, login (SHA-256 + sal) y protección de rutas
├── README.md           # Documentación e instrucciones de ejecución y prueba
└── assets/             # Recursos gráficos y portadas de videojuegos (.png)
