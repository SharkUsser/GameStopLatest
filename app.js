const $ = id => document.getElementById(id);
const catalogo = [
 {titulo:'Mario Kart 8 Deluxe', plataforma:'Nintendo Switch', imagen:'mario.png', tipoCatalogo:'intercambio', condicion:'Segunda mano'},
 {titulo:"Marvel's Spider-Man 2", plataforma:'PlayStation 5', imagen:'spiderman.png', tipoCatalogo:'intercambio', condicion:'Segunda mano'},
 {titulo:'Hollow Knight', plataforma:'Nintendo Switch', imagen:'hollowknight.png', tipoCatalogo:'intercambio', condicion:'Segunda mano'},
 {titulo:'Halo Infinite', plataforma:'Xbox', imagen:'haloinfinite.png', tipoCatalogo:'intercambio', condicion:'Segunda mano'},

 {titulo:'Zelda: Tears of the Kingdom', plataforma:'Nintendo Switch', imagen:'zelda.png', tipoCatalogo:'compra', condicion:'Primera mano'},
 {titulo:'EA Sports FC 25', plataforma:'PlayStation 5', imagen:'fc25.png', tipoCatalogo:'compra', condicion:'Primera mano'},
 {titulo:'Forza Horizon 5', plataforma:'Xbox', imagen:'forzahorizon5.png', tipoCatalogo:'compra', condicion:'Primera mano'},

 {titulo:'Sonic Frontiers', plataforma:'PlayStation 5', imagen:'sonic.png', tipoCatalogo:'compra', condicion:'Segunda mano'},
 {titulo:'Super Mario Odyssey', plataforma:'Nintendo Switch', imagen:'marioodyssey.png', tipoCatalogo:'compra', condicion:'Segunda mano'},
 {titulo:'Animal Crossing: New Horizons', plataforma:'Nintendo Switch', imagen:'animalcrossing.png', tipoCatalogo:'compra', condicion:'Segunda mano'}
];

let publicaciones = [];
let siguienteId = 1;
let actual = null;
let seleccionado = null;
let modoCatalogo = 'compra';

function navegar() {
 const id = location.hash.slice(1) || 'inicio';
 const existe = document.getElementById(id);
 document.querySelectorAll('main > section').forEach(s => s.hidden = s.id !== id);
 if (!existe) $('inicio').hidden = false;
 if (id === 'catalogo' || id === 'intercambios') {
  modoCatalogo = id === 'catalogo' ? 'compra' : 'intercambio';
  if (typeof mostrarCatalogo === 'function') mostrarCatalogo();
 }
}
window.addEventListener('hashchange', navegar);

function boton(texto, accion, clase = '') {
 const b = document.createElement('button');
 b.type = 'button';
 b.textContent = texto;
 if (clase) b.className = clase;
 b.addEventListener('click', accion);
 return b;
}

function juegoRevisado(juego) {
 return juego.tipoCatalogo === 'intercambio' || juego.condicion === 'Segunda mano';
}

function etiquetaTipoJuego(juego) {
 if (juego.tipoCatalogo === 'intercambio') return 'INTERCAMBIO';
 return 'COMPRA · ' + juego.condicion.toUpperCase();
}

function tarjetaBase(juego, modo = 'inicio') {
 const a = document.createElement('article');
 a.className = 'tarjeta';

 const img = document.createElement('img');
 img.src = 'assets/' + juego.imagen;
 img.alt = juego.titulo;

 const info = document.createElement('div');
 const h = document.createElement('h3');
 h.textContent = juego.titulo;
 const p = document.createElement('p');
 p.textContent = juego.plataforma;
 info.append(h, p);

 if (juegoRevisado(juego)) {
  const e = document.createElement('span');
  e.className = 'revisado';
  e.textContent = 'REVISADO';
  info.append(e);
 }

 const t = document.createElement('span');
 t.className = 'tipo';
 t.textContent = etiquetaTipoJuego(juego);
 info.append(t);

 a.append(img, info);
 return a;
}

function abrirDetalleSegunTipo(juego) {
 modoCatalogo = juego.tipoCatalogo;
 location.hash = juego.tipoCatalogo === 'intercambio' ? 'intercambios' : 'catalogo';
 if (typeof mostrarCatalogo === 'function') mostrarCatalogo();
 if (typeof detalle === 'function') detalle(juego);
}

function renderDestacados() {
 $('destacados').replaceChildren();
 catalogo.forEach(j => {
  const t = tarjetaBase(j, 'inicio');
  const lado = document.createElement('div');
  lado.className = 'lado-derecho';
  lado.append(boton('Ver detalle', () => abrirDetalleSegunTipo(j)));
  t.append(lado);
  $('destacados').append(t);
 });
}

function guardar() {}
function mostrar() {}

navegar();
renderDestacados();
