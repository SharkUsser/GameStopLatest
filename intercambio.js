function actualizarModoCatalogo() { mostrarCatalogo(); }

function mostrarCatalogo() {
 const compra = modoCatalogo === 'compra';
 const lista = $(compra ? 'juegos' : 'juegos-intercambio');
 lista.replaceChildren();
 const q = $('buscador').value.trim().toLowerCase();
 const plataforma = $(compra ? 'filtro' : 'filtro-intercambio').value;
 const condicion = compra ? $('condicion').value : '';
 const visibles = catalogo.filter(j =>
  j.tipoCatalogo === modoCatalogo &&
  (!plataforma || j.plataforma === plataforma) &&
  (!condicion || j.condicion === condicion) &&
  (j.titulo + ' ' + j.plataforma).toLowerCase().includes(q)
 );
 if (!visibles.length) {
  lista.textContent = 'No se encontraron videojuegos.';
  return;
 }
 const visiblesOrdenados = visibles;
 visiblesOrdenados.forEach(j => {
  const t = tarjetaBase(j, modoCatalogo);
  const lado = document.createElement('div');
  lado.className = 'lado-derecho';
  lado.append(boton(compra ? 'Ver compra' : 'Ver detalle', () => detalle(j)));
  t.append(lado);
  lista.append(t);
 });
}

function detalle(j) {
 seleccionado = j;
 const panel = $('detalle-juego');
 panel.replaceChildren();
 const img = document.createElement('img');
 img.src = 'assets/' + j.imagen;
 img.alt = j.titulo;
 img.className = 'detalle-img';
 const h = document.createElement('h2');
 h.textContent = j.titulo;
 const p = document.createElement('p');
 const revisado = juegoRevisado(j) ? ' · Revisado por GameStop' : '';
 p.textContent = j.plataforma + ' · ' + (modoCatalogo === 'intercambio' ? 'Disponible para intercambio' : 'Disponible para compra · ' + j.condicion) + revisado;
 panel.append(img, h, p);

 if (modoCatalogo === 'intercambio') {
  const label = document.createElement('label');
  label.htmlFor = 'mi-juego';
  label.textContent = 'Selecciona tu videojuego verificado';
  const select = document.createElement('select');
  select.id = 'mi-juego';
  const base = document.createElement('option');
  base.value = '';
  base.textContent = 'Selecciona un videojuego';
  select.append(base);
  publicaciones
   .filter(x => x.tipo === 'publicacion' && (x.fase === 'Verificación aprobada' || x.fase === 'Oferta rechazada'))
   .forEach(x => {
    const o = document.createElement('option');
    o.value = x.id;
    o.textContent = x.titulo + ' (' + x.plataforma + ')';
    select.append(o);
   });
  panel.append(label, select, boton('Preparar propuesta', () => {
   if (!exigirCuenta()) return;
   const propio = publicaciones.find(x => x.id === Number(select.value));
   if (!propio) {
    alert('Primero registra y verifica un videojuego.');
    return;
   }
   propio.destino = j.titulo;
   cambiar(propio, 'Preparar propuesta');
  }));
 } else {
  panel.append(boton('Solicitar compra', () => {
   if (!exigirCuenta()) return;
   const compra = {
    id: siguienteId++,
    tipo: 'compra',
    titulo: j.titulo,
    plataforma: j.plataforma,
    estado: j.condicion,
    contenido: 'Solicitud de compra desde catálogo',
    fase: 'Compra solicitada',
    destino: '',
    monto: 0
   };
   publicaciones.push(compra);
   guardar();
   mostrar();
   abrirOperacion(compra);
  }));
 }
 location.hash = 'detalle';
}

$('buscador').addEventListener('input', () => {
 if (location.hash !== '#intercambios' && location.hash !== '#catalogo') {
  modoCatalogo = 'compra';
  location.hash = 'catalogo';
 }
 mostrarCatalogo();
});
$('filtro').addEventListener('change', mostrarCatalogo);
$('condicion').addEventListener('change', mostrarCatalogo);
$('filtro-intercambio').addEventListener('change', mostrarCatalogo);
mostrarCatalogo();

const accionesRegistro = accionesOperacion;
accionesOperacion = function(p) {
 accionesRegistro(p);
 if (p.tipo === 'publicacion') {
  if (p.fase === 'Verificación aprobada' || p.fase === 'Oferta rechazada') {
   accion('Ir a intercambios', () => { modoCatalogo = 'intercambio'; location.hash = 'intercambios'; });
  }
  if (p.fase === 'Preparar propuesta') {
   $('explicacion').textContent = 'Propuesta de intercambio por ' + p.destino + '.';
   accion('Enviar propuesta', () => cambiar(p,'Oferta pendiente'));
  }
  if (p.fase === 'Oferta pendiente') {
   $('explicacion').textContent = 'Intercambio solicitado por ' + p.destino + '.';
   accion('Aceptar oferta', () => cambiar(p,'Oferta aceptada'));
   accion('Rechazar oferta', () => cambiar(p,'Oferta rechazada'), 'oscuro');
  }
  if (p.fase === 'Oferta aceptada') accion('Coordinar entrega en tienda', () => cambiar(p,'Entrega en tienda'));
  if (p.fase === 'Entrega en tienda') accion('Confirmar entrega', () => cambiar(p,'Intercambio completado'));
  if (p.fase === 'Intercambio completado') $('explicacion').textContent = 'Intercambio finalizado por ' + p.destino + '.';
 }
};
