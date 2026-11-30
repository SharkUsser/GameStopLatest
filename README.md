# GameStop. Plataforma Web de Intercambio, Venta y Compra (Modelo TO-BE)

Aplicación web tipo **Single Page Application (SPA)** desarrollada en **HTML5, CSS3 y JavaScript puro (Vanilla JS)** para el curso de **Sistemas de Información** (Universidad Peruana Cayetano Heredia). El sistema digitaliza el proceso propuesto (**TO-BE**) de GameStop, permitiendo a los usuarios publicar videojuegos físicos, pasar por una verificación técnica certificada, intercambiar títulos verificados entre jugadores, solicitar ofertas de compra en soles (`S/`) o adquirir juegos de primera y segunda mano.

## Acceso en GitHub Pages

[Abra GameStop en el navegador](https://sharkusser.github.io/GameStopLatest/). La aplicación se abre directamente en la página de inicio.

## Ejecución local

Se requiere Python 3 y un navegador. El archivo de entrada es `index.html`.

### 1. Descargar y descomprimir el proyecto

Si ya tiene el archivo ZIP, descomprímalo. También puede descargarlo desde el botón **Code** del [repositorio de GameStop](https://github.com/sharkusser/GameStopLatest) seleccionando **Download ZIP**. En Windows, haga clic derecho sobre el ZIP y seleccione **Extraer todo**.

### 2. Abrir la terminal en la carpeta del proyecto

Abra la carpeta extraída `GameStopLatest-main`. Compruebe que en esa ventana aparecen `index.html`, `styles.css` y la carpeta `assets`. En Windows, escriba `powershell` en la barra de direcciones del Explorador de archivos y pulse **Enter**. En Linux o macOS, abra una terminal en esa misma carpeta.

### 3. Iniciar el servidor en el puerto 8000

Ejecute el comando correspondiente a su sistema. Mantenga la terminal abierta mientras usa la aplicación.

**Windows**

```powershell
py -3 -m http.server 8000 --bind 127.0.0.1
```

**Linux o macOS**

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

### 4. Abrir la aplicación en el navegador

Cuando la terminal muestre `Serving HTTP on 127.0.0.1 port 8000`, abra [http://127.0.0.1:8000/index.html](http://127.0.0.1:8000/index.html). Esta dirección solicita el archivo `index.html` al servidor de su equipo en el puerto `8000`. En la página de inicio, seleccione **Explorar catálogo** para ver los videojuegos.

Si el puerto `8000` está ocupado, cambie `8000` por `8080` en el comando del paso 3. Después, abra [http://127.0.0.1:8080/index.html](http://127.0.0.1:8080/index.html).

Para detener el servidor, pulse **Ctrl + C** en la terminal.

## Capturas de referencia

Guarde las capturas en `docs/img/`, dentro del repositorio.

| Archivo | Contenido de la captura | Ubicación en el README |
| --- | --- | --- |
| `docs/img/inicio-publico.png` | Página de inicio con la dirección pública visible en el navegador. | Debajo del enlace de acceso en GitHub Pages. |
| `docs/img/servidor-local.png` | Terminal con el comando ejecutado y el puerto 8000 visible. | Al final del paso 3. |
| `docs/img/catalogo-local.png` | Catálogo con las portadas y la dirección local visible en el navegador. | Después del primer párrafo del paso 4. |

## Datos de entrega

La rama oficial es `main`. El diseño de referencia está disponible en el [prototipo de Figma](https://www.figma.com/design/tNAt7FeOJgzq9NzKdjFOsW/Sin-t%C3%ADtulo?node-id=0-1&t=5qLXTrd4thKTFovw-1).

## Equipo de Desarrollo y División Modular

| Integrante | Rama en GitHub | Archivos asignados | Módulo y responsabilidad |
| :--- | :--- | :--- | :--- |
| **Doménica Pérez** | `feature/domenica-core-ui` | `index.html`, `styles.css`, `app.js`, `assets/` | Estructura semántica SPA, diseño responsivo, enrutador por hash, catálogo inicial y vista `#inicio`. |
| **Carlos Pellanne** | `feature/carlos-registro` | `registro.js` | Formulario de publicación con validaciones, buscador de seguimiento (`#seguimiento`) y verificación física (`#operacion`). |
| **Luis Romero** | `feature/luis-intercambio` | `intercambio.js` | Filtros de catálogo (`#catalogo`), vista `#detalle` y flujo completo de propuestas de intercambio (`#intercambios`). |
| **Erick Huancas** | `feature/erick-venta` | `venta.js` | Flujo de venta alternativa a GameStop (`#venta`), validación de tasación en soles (`S/`) y gestión de compras. |
| **Johan Chara** | `feature/johan-cuentas-datos` | `cuenta.js`, `persistencia.js`, `README.md` | Registro y login con hash SHA-256 (`#cuenta`), control de acceso, persistencia en `localStorage` y documentación. |

## Estructura del proyecto

| Archivo o carpeta | Función |
| --- | --- |
| `index.html` | Estructura principal, navegación y vistas (<section>) |
| `styles.css` | Estilos globales, tarjetas, insignias, formularios y responsive |
| `app.js` | Catálogo base, variables globales, router por hash y render inicial |
| `registro.js` | Validación de publicación, listado de seguimiento y verificación física |
| `intercambio.js` | Filtros de catálogo, vista detalle y flujo de intercambios P2P |
| `venta.js` | Flujo de venta alternativa en soles (S/) y ciclo de compras |
| `persistencia.js` | Validación de esquema y almacenamiento en localStorage por usuario |
| `cuenta.js` | Creación de cuentas, login (SHA-256 + sal) y protección de rutas |
| `README.md` | Documentación e instrucciones de ejecución y prueba |
| `assets/` | Recursos gráficos y portadas de videojuegos (.png) |
