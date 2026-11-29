const campos = ['titulo','plataforma','estado','contenido'];

$('formulario').addEventListener('submit', evento => {
 evento.preventDefault();
 if (!exigirCuenta()) return;
 const titulo = $('titulo').value.trim();
 const plataforma = $('plataforma').value;
 const estado = $('estado').value;
 const contenido = $('contenido').value.trim();
 const errores = {};

 if (!titulo) errores.titulo = 'Escribe el título.';
 if (!plataforma) errores.plataforma = 'Selecciona la plataforma.';
 if (!estado) errores.estado = 'Selecciona el estado.';
 if (contenido.length < 10) errores.contenido = 'Escribe al menos 10 caracteres.';

 campos.forEach(c => {
  $('error-'+c).textContent = errores[c] || '';
  $(c).setAttribute('aria-invalid', Boolean(errores[c]));
 });

 if (Object.keys(errores).length) {
  $('mensaje').textContent = 'Revisa los campos indicados.';
  $(Object.keys(errores)[0]).focus();
  return;
 }

 actual = {
  id: siguienteId++,
  tipo: 'publicacion',
  titulo, plataforma, estado, contenido,
  fase: 'Recepción',
  destino: '',
  monto: 0
 };
 publicaciones.push(actual);
 guardar();
 mostrar();
 $('formulario').reset();
 $('mensaje').textContent = 'Videojuego registrado.';
 location.hash = 'seguimiento';
});

$('formulario').addEventListener('input', () => $('mensaje').textContent = '');

function mostrar() {
 $('lista').replaceChildren();
 const q = $('buscar').value.trim().toLowerCase();
 const visibles = publicaciones.filter(p => (p.titulo+' '+p.plataforma+' '+(p.tipo||'')).toLowerCase().includes(q));
 $('contador').textContent = visibles.length + ' de ' + publicaciones.length + ' operaciones';
 if (!visibles.length) {
  $('lista').textContent = 'No hay operaciones para mostrar.';
  return;
 }
 visibles.forEach(p => {
  const fila = document.createElement('article');
  fila.className = 'fila';
  const h = document.createElement('h3');
  h.textContent = p.titulo;
  const tipo = p.tipo === 'compra' ? 'Compra' : 'Publicación';
  const d = document.createElement('p');
  d.textContent = tipo + ' · ' + p.plataforma + ' · ' + p.fase;
  const acciones = document.createElement('div');
  acciones.className = 'acciones';
  acciones.append(
   boton('Ver operación', () => abrirOperacion(p)),
   boton('Eliminar', () => {
    if (!confirm('¿Eliminar esta operación?')) return;
    publicaciones = publicaciones.filter(item => item.id !== p.id);
    guardar();
    mostrar();
   }, 'oscuro')
  );
  fila.append(h, d, acciones);
  $('lista').append(fila);
 });
}

$('buscar').addEventListener('input', mostrar);

function abrirOperacion(p) {
 actual = p;
 $('paso').textContent = p.fase;
 $('situacion').textContent = p.fase;
 $('resultado').textContent = p.titulo;
 $('resumen').textContent = [
  'Tipo: ' + (p.tipo === 'compra' ? 'Compra' : 'Publicación'),
  'Plataforma: ' + p.plataforma,
  'Estado: ' + p.estado,
  'Contenido: ' + p.contenido,
  p.destino ? 'Destino: ' + p.destino : ''
 ].filter(Boolean).join(' · ');
 $('explicacion').textContent = 'Consulta y actualiza la operación.';
 $('controles').replaceChildren();
 accionesOperacion(p);
 location.hash = 'operacion';
}

function cambiar(p, fase) {
 p.fase = fase;
 guardar();
 mostrar();
 abrirOperacion(p);
}

function accion(texto, fn, clase = '') {
 $('controles').append(boton(texto, fn, clase));
}

function accionesOperacion(p) {
 if (p.tipo === 'publicacion') {
  if (p.fase === 'Recepción') accion('Confirmar recepción', () => cambiar(p,'Verificación física'));
  if (p.fase === 'Verificación física') {
   $('explicacion').textContent = 'Comprueba el disco, la caja y el funcionamiento antes de aprobar.';
   accion('Aprobar verificación', () => cambiar(p,'Verificación aprobada'));
   accion('Rechazar verificación', () => cambiar(p,'Verificación rechazada'), 'oscuro');
  }
  if (p.fase === 'Verificación rechazada') $('explicacion').textContent = 'El videojuego no puede intercambiarse ni venderse.';
 }
 accion('Ver seguimiento', () => location.hash = 'seguimiento', 'oscuro');
}

mostrar();
