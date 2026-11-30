# GameStop | Plataforma Web de Intercambio, Venta y Compra

Aplicación web desarrollada como una **Single Page Application (SPA)** utilizando HTML5, CSS3 y JavaScript puro (Vanilla JS), para el curso de **Sistemas de Información** de la Universidad Peruana Cayetano Heredia.

El proyecto implementa el modelo propuesto (TO-BE) de GameStop, digitalizando los procesos de publicación, verificación técnica, intercambio y compraventa de videojuegos físicos.

Los usuarios pueden publicar videojuegos, solicitar su verificación técnica certificada, intercambiar títulos verificados con otros jugadores, recibir ofertas de compra en soles (S/) y adquirir videojuegos nuevos o de segunda mano.

---

## Acceso a la aplicación

**[Abrir GameStop en GitHub Pages](https://sharkusser.github.io/GameStopLatest/)**

La aplicación está desplegada y disponible directamente desde el navegador, sin necesidad de instalar dependencias ni configurar un servidor local.

---

## Ejecución local

Para ejecutar el proyecto localmente se requiere:

- Python 3.
- Un navegador web actualizado.
- Los archivos del proyecto.

El archivo de entrada de la aplicación es `index.html`.

### 1. Descargar el proyecto

Descargue el repositorio desde GitHub:

**[Repositorio oficial de GameStop](https://github.com/sharkusser/GameStopLatest)**

Seleccione **Code → Download ZIP** y extraiga el contenido en su equipo.

### 2. Abrir la terminal en la carpeta del proyecto

Acceda a la carpeta extraída `GameStopLatest-main`.

Compruebe que contiene los siguientes elementos:

- `index.html`
- `styles.css`
- `app.js`
- `assets/`

En Windows, puede escribir `powershell` en la barra de direcciones del Explorador de archivos y pulsar Enter para abrir una terminal en esa ubicación.

En Linux o macOS, abra una terminal directamente en la carpeta del proyecto.

### 3. Iniciar el servidor local

Ejecute el comando correspondiente a su sistema operativo.

**Windows (PowerShell):**

```powershell
py -3 -m http.server 8000 --bind 127.0.0.1
```

**Linux / macOS:**

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Mantenga la terminal abierta mientras utiliza la aplicación.

### 4. Acceder a GameStop

Cuando aparezca el mensaje `Serving HTTP on 127.0.0.1 port 8000`, abra la siguiente dirección en su navegador:

**http://127.0.0.1:8000/index.html**

La página de inicio permite acceder a las diferentes funcionalidades de la plataforma. Seleccione **Explorar catálogo** para consultar los videojuegos disponibles.

**Si el puerto 8000 está ocupado:**

Puede utilizar el puerto alternativo 8080:

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

En Windows, puede utilizar igualmente el comando anterior sustituyendo `python3` por `py -3`.

Acceda a:

http://127.0.0.1:8080/index.html

Para detener el servidor local, pulse `Ctrl + C` en la terminal.

---

## Equipo de desarrollo y división modular

El proyecto se desarrolló mediante una distribución modular de responsabilidades. Cada integrante trabajó en una rama independiente de GitHub para implementar funcionalidades específicas.

<table width="100%">
<thead>
<tr>
<th width="17%">Integrante</th>
<th width="23%">Rama en GitHub</th>
<th width="22%">Archivos asignados</th>
<th width="38%">Módulo y responsabilidad</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Doménica Pérez</strong></td>
<td><code>feature/domenica-core-ui</code></td>
<td><code>index.html</code>, <code>styles.css</code>, <code>app.js</code>, <code>assets/</code></td>
<td>Estructura semántica de la SPA, diseño responsivo, enrutador por hash, catálogo inicial y vista <code>#inicio</code>.</td>
</tr>
<tr>
<td><strong>Carlos Pellanne</strong></td>
<td><code>feature/carlos-registro</code></td>
<td><code>registro.js</code></td>
<td>Formulario de publicación con validaciones, buscador de seguimiento (<code>#seguimiento</code>) y verificación física (<code>#operacion</code>).</td>
</tr>
<tr>
<td><strong>Luis Romero</strong></td>
<td><code>feature/luis-intercambio</code></td>
<td><code>intercambio.js</code></td>
<td>Filtros de catálogo (<code>#catalogo</code>), vista de detalle (<code>#detalle</code>) y flujo de propuestas de intercambio (<code>#intercambios</code>).</td>
</tr>
<tr>
<td><strong>Erick Huancas</strong></td>
<td><code>feature/erick-venta</code></td>
<td><code>venta.js</code></td>
<td>Flujo de venta alternativa a GameStop (<code>#venta</code>), validación de tasaciones en soles (S/) y gestión de compras.</td>
</tr>
<tr>
<td><strong>Johan Chara</strong></td>
<td><code>feature/johan-cuentas-datos</code></td>
<td><code>cuenta.js</code>, <code>persistencia.js</code>, <code>README.md</code></td>
<td>Registro y autenticación con SHA-256 y sal (<code>#cuenta</code>), control de acceso, persistencia en <code>localStorage</code> y documentación.</td>
</tr>
</tbody>
</table>

---

## Estructura del proyecto

La aplicación está organizada en módulos JavaScript independientes, con una estructura central que integra las vistas, la navegación y la persistencia de datos.

<table width="100%">
<thead>
<tr>
<th width="25%">Archivo o carpeta</th>
<th width="75%">Descripción y funcionalidad</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>index.html</code></td>
<td>Estructura principal de la aplicación, navegación y definición de las vistas mediante elementos <code>&lt;section&gt;</code>.</td>
</tr>
<tr>
<td><code>styles.css</code></td>
<td>Estilos globales, tarjetas, insignias, formularios y diseño responsivo.</td>
</tr>
<tr>
<td><code>app.js</code></td>
<td>Catálogo inicial, variables globales, enrutador basado en hash y renderizado inicial.</td>
</tr>
<tr>
<td><code>registro.js</code></td>
<td>Validación de publicaciones, seguimiento de solicitudes y proceso de verificación física.</td>
</tr>
<tr>
<td><code>intercambio.js</code></td>
<td>Filtros del catálogo, visualización de detalles y gestión de intercambios entre usuarios (P2P).</td>
</tr>
<tr>
<td><code>venta.js</code></td>
<td>Proceso de venta alternativa en soles (S/) y gestión del ciclo de compras.</td>
</tr>
<tr>
<td><code>persistencia.js</code></td>
<td>Validación del esquema de datos y almacenamiento persistente mediante <code>localStorage</code>, organizado por usuario.</td>
</tr>
<tr>
<td><code>cuenta.js</code></td>
<td>Creación de cuentas, autenticación mediante SHA-256 con sal y protección de rutas.</td>
</tr>
<tr>
<td><code>README.md</code></td>
<td>Documentación del proyecto, descripción de sus módulos e instrucciones de ejecución.</td>
</tr>
<tr>
<td><code>assets/</code></td>
<td>Recursos gráficos, imágenes y portadas de videojuegos en formato PNG.</td>
</tr>
</tbody>
</table>

---

## Información complementaria

| Elemento | Referencia |
|---|---|
| Repositorio oficial | [GameStopLatest en GitHub](https://github.com/sharkusser/GameStopLatest) |
| Rama principal | `main` |
| Prototipo de diseño | [Diseño en Figma](https://www.figma.com/design/tNAt7FeOJgzq9NzKdjFOsW/Sin-t%C3%ADtulo?node-id=0-1&t=5qLXTrd4thKTFovw-1) |
| Aplicación desplegada | [GameStop en GitHub Pages](https://sharkusser.github.io/GameStopLatest/) |

---

**GameStop — Sistemas de Información**  
Universidad Peruana Cayetano Heredia.
