function parseMongooseErrors(error) {
    const errores = {};

    if (error.name === 'ValidationError') {
        Object.keys(error.errors).forEach((key) => {
            errores[key] = error.errors[key].message;
        });
        return { status: 400, body: { mensaje: 'Error de validación.', detalles: errores } };
    }

    if (error.code === 11000) {
        const camposDuplicados = Object.keys(error.keyPattern || {}).reduce((acc, clave) => {
            acc[clave] = `El valor para '${clave}' ya existe y debe ser único.`;
            return acc;
        }, {});
        return { status: 409, body: { mensaje: 'Conflicto de datos únicos.', detalles: camposDuplicados } };
    }

    if (error.name === 'CastError') {
        return { status: 400, body: { mensaje: 'Identificador inválido.', detalle: error.message } };
    }

    return null;
}

function errorHandler(err, req, res, next) {
    const parsed = parseMongooseErrors(err);
    if (parsed) {
        return res.status(parsed.status).json(parsed.body);
    }

    console.error('Error no manejado:', err);
    res.status(500).json({ mensaje: 'Error interno del servidor.', error: err.message || err });
}

module.exports = errorHandler;
