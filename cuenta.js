// Cuentas de práctica guardadas únicamente en este navegador.
const CLAVE_CUENTAS = 'gamestop-cuentas';
let usuarios = [];
try { usuarios = JSON.parse(localStorage.getItem(CLAVE_CUENTAS) || '[]'); } catch (error) { usuarios = []; }
let usuario = usuarios.find(u => u.correo === localStorage.getItem('gamestop-sesion')) || null;

// Evita guardar la contraseña como texto. Requiere HTTPS o localhost.
async function huella(clave, sal) {
 const datos = new TextEncoder().encode(clave + sal);
 const hash = await crypto.subtle.digest('SHA-256', datos);
 return Array.from(new Uint8Array(hash)).map(n => n.toString(16).padStart(2,'0')).join('');
}
function mostrarCuenta() {
 $('acceso-cuenta').hidden = Boolean(usuario);
 $('perfil-cuenta').hidden = !usuario;
 $('enlace-cuenta').textContent = usuario ? '◉ ' + usuario.nombre : '◉ Mi cuenta';
 if (usuario) {
  $('saludo-cuenta').textContent = 'Hola, ' + usuario.nombre + ' ' + usuario.apellido;
  $('email-perfil').textContent = usuario.correo;
  $('total-perfil').textContent = 'Mis operaciones: ' + publicaciones.length;
 }
}
function iniciarSesion(persona) {
 localStorage.setItem('gamestop-sesion', persona.correo);
 usuario = persona;
 actual = null;
 cargar(); mostrar(); mostrarCuenta();
 location.hash = 'cuenta';
}
function exigirCuenta() {
 if (usuario) return true;
 location.hash = 'cuenta';
 $('mensaje-entrar').textContent = 'Inicia sesión o crea una cuenta para continuar.';
 return false;
}
$('crear-cuenta').addEventListener('submit', async evento => {
 evento.preventDefault();
 const nombre = $('nombre-cuenta').value.trim();
 const apellido = $('apellido-cuenta').value.trim();
 const correo = $('correo-cuenta').value.trim().toLowerCase();
 const clave = $('clave-cuenta').value;
 const mensaje = $('mensaje-crear');
 if (!nombre || !apellido || clave.length < 8) { mensaje.textContent = 'Completa todos los datos correctamente.'; return; }
 if (usuarios.some(u => u.correo === correo)) { mensaje.textContent = 'Este correo ya tiene una cuenta.'; return; }
 try {
  const sal = crypto.randomUUID();
  const persona = {nombre, apellido, correo, sal, clave: await huella(clave, sal)};
  const nuevos = [...usuarios, persona];
  localStorage.setItem(CLAVE_CUENTAS, JSON.stringify(nuevos));
  usuarios = nuevos;
  $('crear-cuenta').reset(); mensaje.textContent = '';
  iniciarSesion(persona);
 } catch (error) { mensaje.textContent = 'No se pudo guardar la cuenta. Usa Live Server o GitHub Pages.'; }
});
$('entrar-cuenta').addEventListener('submit', async evento => {
 evento.preventDefault();
 const correo = $('correo-entrada').value.trim().toLowerCase();
 const persona = usuarios.find(u => u.correo === correo);
 try {
  if (!persona || persona.clave !== await huella($('clave-entrada').value, persona.sal)) {
   $('mensaje-entrar').textContent = 'Correo o contraseña incorrectos.'; return;
  }
  $('entrar-cuenta').reset(); $('mensaje-entrar').textContent = '';
  iniciarSesion(persona);
 } catch (error) { $('mensaje-entrar').textContent = 'No se pudo iniciar sesión.'; }
});
$('salir-cuenta').addEventListener('click', () => {
 localStorage.removeItem('gamestop-sesion'); usuario = null; actual = null;
 publicaciones = []; siguienteId = 1; mostrar(); mostrarCuenta();
 $('aviso').textContent = ''; location.hash = 'cuenta';
});
function revisarAcceso() {
 if (['#registro','#seguimiento','#venta','#operacion'].includes(location.hash) && !usuario) exigirCuenta();
 mostrarCuenta();
}
window.addEventListener('hashchange', revisarAcceso);
revisarAcceso();
