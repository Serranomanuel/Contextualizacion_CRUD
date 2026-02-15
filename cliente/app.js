const formulario = document.querySelector('form');
const nombre = document.querySelector('#nombre')
const identificador = document.querySelector('#identificador')
const documento = document.querySelector('#documento');
const listado = document.querySelector('#listado');
// Métodos
const crearUsuario = async (nombre, documento) => {
  const solicitud = await fetch('http://localhost:3000/users', {
    method: "POST",
    headers: {
      'Content-type': 'application/json; charset=UTF-8',
    },
    body: JSON.stringify({
      nombre,
      documento
    })
  });
  const data = await solicitud.json();
  return data;
}

const listarUsuarios = async () => {
  const solicitud = await fetch('http://localhost:3000/users');
  const data = solicitud.json();
  return data;
}

const crearListado = (usuarios) => {
  usuarios.forEach(usuario => {
    const div = document.createElement('div');
    const nombre = document.createElement('p');
    const documento = document.createElement('p');
    const editar = document.createElement("button")
    const eliminar = document.createElement("button")
    nombre.textContent = usuario.nombre;
    documento.textContent = usuario.documento;
    editar.textContent = "Editar"
    eliminar.textContent = "Eliminar"
    eliminar.classList.add('eliminar')
    editar.classList.add('editar')
    div.setAttribute("data-id", usuario.id);
    div.append(nombre, documento, editar, eliminar)
    listado.append(div)
  });
}

const actualizarListado = (usuario) => {
  const div = document.createElement('div');
  const nombre = document.createElement('p');
  const documento = document.createElement('p');
  const editar = document.createElement("button")
  const eliminar = document.createElement("button")
  nombre.textContent = usuario.nombre;
  documento.textContent = usuario.documento;
  nombre.textContent = usuario.nombre;
  documento.textContent = usuario.documento;
  editar.textContent = "Editar"
  eliminar.textContent = "Eliminar"
  editar.classList.add('editar')
  eliminar.classList.add('eliminar')
  div.setAttribute("data-id", usuario.id);
  div.append(nombre, documento, editar, eliminar)
  listado.append(div)
}

const buscarUsuario = async (id) => {
  const solicitud = await fetch(`http://localhost:3000/users/${id}`);
  const data = await solicitud.json();
  return data;
}

const llenarFormulario = (usuario) => {
  nombre.value = usuario.nombre;
  documento.value = usuario.documento;
  identificador.value = usuario.id
}

const actualizarUsuario = async (id, nombre, documento) => {
  const solicitud = await fetch(`http://localhost:3000/users/${id}`, {
    method: "PATCH",
    headers: {
      'Content-type': 'application/json; charset=UTF-8',
    },
    body: JSON.stringify({
      nombre,
      documento
    })
  });
  const data = await solicitud.json();
  console.log(data);

}

const eliminarUsuario = async (id) => {
  const solicitud = await fetch(`http://localhost:3000/users/${id}`, {
    method: 'DELETE',
  });
  console.log(solicitud);

}

// Eventos
document.addEventListener('DOMContentLoaded', async () => {
  const lista = await listarUsuarios();
  crearListado(lista)

});

document.addEventListener('click', async (e) => {

  let eliminar = e.target.closest('.eliminar');
  let editar = e.target.closest('.editar');

  if (eliminar != null) {
    let elemento = eliminar.closest('div');
    let pregunta = confirm("¿Esta seguro de eliminar el registro?")
    if (pregunta) {
      eliminarUsuario(elemento.dataset.id)
    }
  }

  if (editar != null) {
    let elemento = editar.closest('div');
    let usuario = await buscarUsuario(elemento.dataset.id)
    llenarFormulario(usuario)
  }
});

formulario.addEventListener('submit', async (e) => {
  let respuesta;
  e.preventDefault();
  if (nombre.value.trim() == '') {
    alert("El nombre no puede estar vacio")
    nombre.focus()
    return
  }
  if (documento.value.trim() == '') {
    alert("El documento no puede estar vacio")
    documento.focus()
    return
  }
  if (identificador.value) {
    respuesta = await actualizarUsuario(identificador.value, nombre.value, documento.value);
  } else {
    respuesta = await crearUsuario(nombre.value, documento.value);
  }

  if (respuesta.nombre != "") {
    formulario.reset();
  }

  actualizarListado(respuesta)
});