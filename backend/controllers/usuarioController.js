const Usuario = require('../models/Usuario');

function parseDireccion(direccion) {
    if (!direccion) return null;
    if (typeof direccion === 'string') {
        try {
            return JSON.parse(direccion);
        } catch (error) {
            return null;
        }
    }
    return direccion;
}

async function crearUsuario(req, res, next) {
    try {
        const usuarioData = {
            nombre: req.body.nombre,
            rut: req.body.rut,
            correo: req.body.correo,
            telefono: req.body.telefono || null,
            fechaNacimiento: req.body.fechaNacimiento,
            nacionalidad: req.body.nacionalidad,
            genero: req.body.genero,
            direccion: parseDireccion(req.body.direccion),
            contrasena: req.body.contrasena
        };

        const usuarioCreado = await Usuario.create(usuarioData);
        res.status(201).json({ mensaje: 'Usuario creado con éxito.', usuario: usuarioCreado });
    } catch (error) {
        next(error);
    }
}

async function listarUsuarios(req, res, next) {
    try {
        const usuarios = await Usuario.aggregate([
            {
                $lookup: {
                    from: 'paises',
                    localField: 'nacionalidad',
                    foreignField: 'iso2',
                    as: 'paisOrigen'
                }
            },
            {
                $unwind: {
                    path: '$paisOrigen',
                    preserveNullAndEmptyArrays: true
                }
            },
            {
                $project: {
                    nombre: 1,
                    rut: 1,
                    correo: 1,
                    telefono: 1,
                    fechaNacimiento: 1,
                    nacionalidad: 1,
                    genero: 1,
                    direccion: 1,
                    fechaRegistro: 1,
                    activo: 1,
                    paisNombre: '$paisOrigen.nombre',
                    paisNacionalidad: '$paisOrigen.nacionalidad'
                }
            }
        ]);

        res.status(200).json(usuarios);
    } catch (error) {
        next(error);
    }
}

async function obtenerUsuarioPorId(req, res, next) {
    try {
        const usuario = await Usuario.findById(req.params.id).select('-contrasena');
        if (!usuario) {
            return res.status(404).json({ mensaje: 'Usuario no encontrado.' });
        }
        res.status(200).json(usuario);
    } catch (error) {
        next(error);
    }
}

async function actualizarUsuario(req, res, next) {
    try {
        const usuario = await Usuario.findById(req.params.id);
        if (!usuario) {
            return res.status(404).json({ mensaje: 'Usuario no encontrado.' });
        }

        if (req.body.nombre !== undefined) usuario.nombre = req.body.nombre;
        if (req.body.rut !== undefined) usuario.rut = req.body.rut;
        if (req.body.correo !== undefined) usuario.correo = req.body.correo;
        if (req.body.telefono !== undefined) usuario.telefono = req.body.telefono;
        if (req.body.fechaNacimiento !== undefined) usuario.fechaNacimiento = req.body.fechaNacimiento;
        if (req.body.nacionalidad !== undefined) usuario.nacionalidad = req.body.nacionalidad;
        if (req.body.genero !== undefined) usuario.genero = req.body.genero;
        if (req.body.direccion !== undefined) usuario.direccion = parseDireccion(req.body.direccion);
        if (req.body.contrasena) usuario.contrasena = req.body.contrasena;
        if (req.body.activo !== undefined) usuario.activo = req.body.activo;

        await usuario.save();
        res.status(200).json({ mensaje: 'Usuario actualizado correctamente.', usuario });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    crearUsuario,
    listarUsuarios,
    obtenerUsuarioPorId,
    actualizarUsuario
};