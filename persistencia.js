const CLAVE = 'gamestop-operaciones-v10';
function claveOperaciones() { return CLAVE + ':' + (localStorage.getItem('gamestop-sesion') || 'invitado'); }
function guardar() {
 try {
  localStorage.setItem(claveOperaciones(), JSON.stringify(publicaciones));
  $('aviso').textContent = 'Cambios guardados en este navegador.';
 } catch (error) {
  $('aviso').textContent = 'Cambio solo en memoria. Podría perderse.';
 }
}

function cargar() {
 try {
  const texto = localStorage.getItem(claveOperaciones());
  const datos = texto === null ? [] : JSON.parse(texto);
  const fases = [
   'Recepción','Verificación física','Verificación aprobada','Verificación rechazada',
   'Preparar propuesta','Oferta pendiente','Oferta aceptada','Oferta rechazada','Entrega en tienda','Intercambio completado',
   'Venta alternativa','Valoración','Oferta de compra','Venta aceptada','Venta rechazada','Venta completada',
   'Compra solicitada','Compra en proceso','Compra completada','Compra cancelada'
  ];
  if (!Array.isArray(datos) || !datos.every(p => p && Number.isInteger(p.id) && p.id > 0 && campos.every(c => typeof p[c] === 'string') && typeof p.tipo === 'string' && fases.includes(p.fase) && typeof p.destino === 'string' && Number.isFinite(p.monto) && p.monto >= 0) || new Set(datos.map(p => p.id)).size !== datos.length) {
   throw new Error('Datos inválidos');
  }
  publicaciones = datos;
  siguienteId = publicaciones.reduce((max,p) => Math.max(max,p.id), 0) + 1;
 } catch (error) {
  publicaciones = []; siguienteId = 1;
  $('aviso').textContent = 'No se pudieron recuperar los datos. Se inició una lista vacía.';
 }
}

cargar();
mostrar();
if (['#operacion','#detalle'].includes(location.hash)) location.hash = 'seguimiento';
