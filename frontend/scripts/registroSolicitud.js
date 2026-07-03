window.onload = function () {
    cargarUsuarios();
};

async function cargarUsuarios() {
    try {
        const respuesta = await fetch('http://localhost:3000/api/usuarios');
        const usuarios = await respuesta.json();

        const selectUsuario = document.getElementById('selectUsuario');
        usuarios.forEach(usuario => {
            const opcion = document.createElement('option');
            opcion.value = usuario._id;
            opcion.textContent = `${usuario.nombre} - ${usuario.rut}`;
            selectUsuario.appendChild(opcion);
        });
    } catch (error) {
        console.error('Error cargando usuarios:', error);
    }
}

async function enviarSolicitud() {
    const formulario = document.getElementById('registroSolicitud');
    const datos = new FormData(formulario);
    const data = Object.fromEntries(datos.entries());

    if (!data.usuario || !data.titulo || !data.descripcion || !data.categoria) {
        alert('Complete todos los datos obligatorios.');
        return;
    }

    try {
        const respuesta = await fetch('http://localhost:3000/api/solicitudes', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            alert(resultado.mensaje || 'Error al guardar la solicitud.');
            return;
        }

        alert('Solicitud registrada con éxito.');
        formulario.reset();
        window.location.href = './listaSolicitudes.html';
    } catch (error) {
        console.error('Error al guardar la solicitud:', error);
        alert('Error al guardar la solicitud. Revise la consola.');
    }
}
