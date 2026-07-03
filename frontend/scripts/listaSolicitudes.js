window.onload = function () {
    cargarSolicitudes();
};

async function cargarSolicitudes() {
    try {
        const respuesta = await fetch('http://localhost:3000/api/solicitudes');
        const solicitudes = await respuesta.json();

        new DataTable('#tablaSolicitudes', {
            data: solicitudes,
            columns: [
                { data: 'titulo' },
                { data: 'categoria' },
                { data: 'estado' },
                { data: 'montoSolicitado' },
                { data: 'usuarioNombre' },
                { data: 'usuarioRut' },
                { data: 'usuarioCorreo' }
            ]
        });
    } catch (error) {
        console.error('Error cargando solicitudes:', error);
    }
}
