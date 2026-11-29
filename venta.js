const accionesIntercambio = accionesOperacion;
accionesOperacion = function(p) {
 accionesIntercambio(p);
 if (p.tipo === 'publicacion') {
  if (p.fase === 'Verificación aprobada' || p.fase === 'Oferta rechazada') {
   accion('Solicitar venta alternativa', () => cambiar(p,'Venta alternativa'));
  }
  if (p.fase === 'Venta alternativa') accion('Iniciar valoración', () => cambiar(p,'Valoración'));
  if (p.fase === 'Valoración') {
   $('explicacion').textContent = 'Ingresa la valoración de compra en soles.';
   const label = document.createElement('label');
   label.htmlFor = 'monto';
   label.textContent = 'Monto de la oferta (S/)';
   const monto = document.createElement('input');
   monto.id = 'monto';
   monto.type = 'number';
   monto.min = '0.01';
   monto.step = '0.01';
   $('controles').append(label, monto);
   accion('Presentar oferta', () => {
    if (!monto.value || !monto.validity.valid || Number(monto.value) <= 0) {
     alert('Ingresa un monto válido.');
     monto.focus();
     return;
    }
    p.monto = Number(monto.value);
    cambiar(p,'Oferta de compra');
   });
  }
  if (p.fase === 'Oferta de compra') {
   $('explicacion').textContent = 'Oferta de compra: S/ ' + p.monto.toFixed(2);
   accion('Aceptar venta', () => cambiar(p,'Venta aceptada'));
   accion('Rechazar venta', () => cambiar(p,'Venta rechazada'), 'oscuro');
  }
  if (p.fase === 'Venta aceptada') accion('Confirmar venta', () => cambiar(p,'Venta completada'));
  if (p.fase === 'Venta rechazada') $('explicacion').textContent = 'Conservaste el videojuego.';
  if (p.fase === 'Venta completada') $('explicacion').textContent = 'Venta finalizada por S/ ' + p.monto.toFixed(2) + '.';
 }

 if (p.tipo === 'compra') {
  if (p.fase === 'Compra solicitada') {
   $('explicacion').textContent = 'Solicitud registrada correctamente.';
   accion('Procesar compra', () => cambiar(p, 'Compra en proceso'));
   accion('Cancelar compra', () => cambiar(p, 'Compra cancelada'), 'oscuro');
  }
  if (p.fase === 'Compra en proceso') {
   $('explicacion').textContent = 'La compra se encuentra en proceso.';
   accion('Confirmar compra', () => cambiar(p, 'Compra completada'));
   accion('Cancelar compra', () => cambiar(p, 'Compra cancelada'), 'oscuro');
  }
  if (p.fase === 'Compra completada') $('explicacion').textContent = 'Compra completada con éxito.';
  if (p.fase === 'Compra cancelada') $('explicacion').textContent = 'La solicitud de compra fue cancelada.';
 }
};
