# GameStop - Plataforma Web de Intercambio, Venta y Compra

Aplicación web desarrollada como una **Single Page Application (SPA)** utilizando HTML5, CSS3 y JavaScript puro (Vanilla JS), para el curso de **Sistemas de Información** de la Universidad Peruana Cayetano Heredia.

El proyecto implementa el modelo propuesto (TO-BE) de GameStop, digitalizando los procesos de publicación, verificación técnica, intercambio y compraventa de videojuegos físicos.

Los usuarios pueden publicar videojuegos, solicitar su verificación técnica certificada, intercambiar títulos verificados con otros jugadores, recibir ofertas de compra en soles (S/) y adquirir videojuegos nuevos o de segunda mano.

---

## 1. Acceso a la aplicación

<p align="center">
  <a href="https://sharkusser.github.io/GameStopLatest/">
    <img src="https://img.shields.io/badge/ABRIR_GAMESTOP-2563EB?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Abrir GameStop en GitHub Pages">
  </a>
</p>

La aplicación está desplegada y disponible directamente desde el navegador, sin necesidad de instalar dependencias ni configurar un servidor local.

<p align="center">
  <a href="https://github.com/sharkusser/GameStopLatest">
    <img src="https://img.shields.io/badge/REPOSITORIO-GITHUB-24292F?style=for-the-badge&logo=github&logoColor=white" alt="Repositorio de GitHub">
  </a>
  <a href="https://www.figma.com/design/tNAt7FeOJgzq9NzKdjFOsW/Sin-t%C3%ADtulo?node-id=0-1&t=5qLXTrd4thKTFovw-1">
    <img src="https://img.shields.io/badge/PROTOTIPO-FIGMA-9747FF?style=for-the-badge&logo=figma&logoColor=white" alt="Prototipo de Figma">
  </a>
</p>

---

## 2. Vista previa de la aplicación

Las siguientes capturas muestran la interfaz de GameStop y su funcionamiento en el navegador.

### 2.1. Página de inicio

<p align="center">
  <img src="docs/img/inicio-publico.png" alt="Página de inicio de GameStop" width="100%">
</p>

### 2.2. Ejecución del servidor local

<p align="center">
  <img src="docs/img/servidor-local.png" alt="Ejecución del servidor local de GameStop" width="100%">
</p>

### 2.3. Catálogo de videojuegos

<p align="center">
  <img src="docs/img/catalogo-local.png" alt="Catálogo de videojuegos de GameStop" width="100%">
</p>

---

## 3. Ejecución local

### 3.1. Requisitos

Para ejecutar el proyecto localmente se necesita:

- Python 3.
- Un navegador web actualizado.
- Los archivos completos del proyecto.

El archivo de entrada de la aplicación es `index.html`.

### 3.2. Descargar el proyecto

Acceda al repositorio oficial de GameStop:

<p>
  <a href="https://github.com/sharkusser/GameStopLatest">
    <img src="https://img.shields.io/badge/DESCARGAR_PROYECTO-GITHUB-24292F?style=for-the-badge&logo=github&logoColor=white" alt="Descargar proyecto desde GitHub">
  </a>
</p>

Seleccione **Code** y después **Download ZIP**.

Descomprima el archivo descargado en su equipo. En Windows, puede utilizar la opción **Extraer todo** del menú contextual del archivo ZIP.

### 3.3. Abrir la terminal en la carpeta del proyecto

Acceda a la carpeta extraída `GameStopLatest-main`.

Abra una terminal directamente en esa ubicación.

En Windows, puede escribir `powershell` en la barra de direcciones del Explorador de archivos y pulsar Enter.

En Linux o macOS, abra una terminal en la carpeta del proyecto.

### 3.4. Iniciar el servidor local

Ejecute el comando correspondiente a su sistema operativo.

**Windows (PowerShell):**

```powershell
py -3 -m http.server 8000 --bind 127.0.0.1
```

**Linux o macOS:**

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Mantenga la terminal abierta mientras utiliza la aplicación.

Cuando aparezca el mensaje `Serving HTTP on 127.0.0.1 port 8000`, el servidor estará disponible.

### 3.5. Abrir la aplicación en el navegador

Ingrese a la siguiente dirección:

<p>
  <a href="http://127.0.0.1:8000/index.html">
    <img src="https://img.shields.io/badge/ABRIR_APLICACION-127.0.0.1:8000-2563EB?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Abrir aplicación local">
  </a>
</p>

Se mostrará la página de inicio de GameStop. Seleccione **Explorar catálogo** para consultar los videojuegos disponibles y acceder a las funcionalidades de la plataforma.

### 3.6. Puerto alternativo

Si el puerto 8000 está ocupado, puede utilizar el puerto 8080.

**Windows:**

```powershell
py -3 -m http.server 8080 --bind 127.0.0.1
```

**Linux o macOS:**

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

Acceda a:

[http://127.0.0.1:8080/index.html](http://127.0.0.1:8080/index.html)

Para detener el servidor, pulse `Ctrl + C` en la terminal.

---

## 4. Equipo de desarrollo y división modular

El desarrollo se organizó mediante una distribución modular de responsabilidades. Cada integrante trabajó en una rama independiente de GitHub para implementar funcionalidades específicas de la plataforma.

<table width="100%">
<thead>
<tr>
<th width="15%">Integrante</th>
<th width="23%">Rama en GitHub</th>
<th width="22%">Archivos asignados</th>
<th width="40%">Módulo y responsabilidad</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Doménica Pérez</strong></td>
<td><code>feature/domenica-core-ui</code></td>
<td><code>index.html</code>, <code>styles.css</code>, <code>app.js</code>, <code>assets/</code></td>
<td>Estructura semántica SPA, diseño responsivo, enrutador por hash, catálogo inicial y vista <code>#inicio</code>.</td>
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

## 5. Estructura del proyecto

El proyecto está organizado en archivos y carpetas independientes que distribuyen las responsabilidades de interfaz, navegación, gestión de usuarios, intercambios, ventas y persistencia de información.

<table width="100%">
<thead>
<tr>
<th width="25%">Archivo o carpeta</th>
<th width="75%">Descripción y funcionalidad</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>assets/</code></td>
<td>Recursos gráficos y portadas de videojuegos utilizados por la aplicación.</td>
</tr>
<tr>
<td><code>docs/img/</code></td>
<td>Capturas de pantalla utilizadas en la documentación del proyecto.</td>
</tr>
<tr>
<td><code>LICENSE</code></td>
<td>Archivo que contiene los términos de licencia del proyecto.</td>
</tr>
<tr>
<td><code>README.md</code></td>
<td>Documentación principal del proyecto, descripción de los módulos e instrucciones de ejecución.</td>
</tr>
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
<td>Formulario de publicación, validaciones, seguimiento de solicitudes y verificación física.</td>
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
<td><code>cuenta.js</code></td>
<td>Creación de cuentas, autenticación mediante SHA-256 con sal y protección de rutas.</td>
</tr>
<tr>
<td><code>persistencia.js</code></td>
<td>Validación del esquema de datos y almacenamiento persistente mediante <code>localStorage</code>, organizado por usuario.</td>
</tr>
</tbody>
</table>

---

## 6. Diseño de la aplicación

El diseño de referencia de GameStop se encuentra disponible en el siguiente prototipo:

<p>
  <a href="https://www.figma.com/design/tNAt7FeOJgzq9NzKdjFOs/Sin-t%C3%ADtulo?node-id=0-1&t=5qLXTrd4thKTFovw-1">
    <img src="https://img.shields.io/badge/VER_PROTOTIPO-FIGMA-9747FF?style=for-the-badge&logo=figma&logoColor=white" alt="Ver prototipo de Figma">
  </a>
</p>

El prototipo presenta la propuesta visual de la plataforma y sirve como referencia para la implementación de sus diferentes vistas y componentes.

---

## 7. Información general

<table width="100%">
<thead>
<tr>
<th width="30%">Elemento</th>
<th width="70%">Información</th>
</tr>
</thead>
<tbody>
<tr>
<td>Nombre del proyecto</td>
<td>GameStop</td>
</tr>
<tr>
<td>Repositorio</td>
<td><a href="https://github.com/sharkusser/GameStopLatest">GameStopLatest</a></td>
</tr>
<tr>
<td>Rama principal</td>
<td><code>main</code></td>
</tr>
<tr>
<td>Aplicación desplegada</td>
<td><a href="https://sharkusser.github.io/GameStopLatest/">GitHub Pages</a></td>
</tr>
<tr>
<td>Tecnologías</td>
<td>HTML5, CSS3 y JavaScript (Vanilla JS).</td>
</tr>
<tr>
<td>Arquitectura</td>
<td>Single Page Application (SPA).</td>
</tr>
<tr>
<td>Persistencia</td>
<td>LocalStorage.</td>
</tr>
<tr>
<td>Institución</td>
<td>Universidad Peruana Cayetano Heredia.</td>
</tr>
<tr>
<td>Curso</td>
<td>Sistemas de Información.</td>
</tr>
</tbody>
</table>

---

<p align="center">
  <a href="https://sharkusser.github.io/GameStopLatest/">
    <img src="https://img.shields.io/badge/GAMESTOP-PLATAFORMA_WEB-256
