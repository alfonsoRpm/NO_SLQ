const mongoose = require('mongoose');
const Solicitud = require('../models/Solicitud');
const Usuario = require('../models/Usuario');

async function crearSolicitud(req, res, next) {
    try {
        const solicitudData = {
            usuario: req.body.usuario,
            titulo: req.body.titulo,
            descripcion: req.body.descripcion,
            categoria: req.body.categoria,
            montoSolicitado: req.body.montoSolicitado || 0
        };

        const usuarioExistente = await Usuario.exists({ _id: solicitudData.usuario });
        if (!usuarioExistente) {
            return res.status(404).json({ mensaje: 'No existe el usuario seleccionado para la solicitud.' });
        }

        const solicitudCreada = await Solicitud.create(solicitudData);
        res.status(201).json({ mensaje: 'Solicitud creada con éxito.', solicitud: solicitudCreada });
    } catch (error) {
        next(error);
    }
}

async function listarSolicitudes(req, res, next) {
    try {
        const solicitudes = await Solicitud.aggregate([
            {
                $lookup: {
                    from: 'usuarios',
                    localField: 'usuario',
                    foreignField: '_id',
                    as: 'usuarioInfo'
                }
            },
            {
                $unwind: {
                    path: '$usuarioInfo',
                    preserveNullAndEmptyArrays: true
                }
            },
            {
                $project: {
                    titulo: 1,
                    descripcion: 1,
                    categoria: 1,
                    estado: 1,
                    fechaSolicitud: 1,
                    montoSolicitado: 1,
                    usuario: '$usuarioInfo._id',
                    usuarioNombre: '$usuarioInfo.nombre',
                    usuarioRut: '$usuarioInfo.rut',
                    usuarioCorreo: '$usuarioInfo.correo',
                    usuarioTelefono: '$usuarioInfo.telefono',
                    usuarioNacionalidad: '$usuarioInfo.nacionalidad'
                }
            }
        ]);

        res.status(200).json(solicitudes);
    } catch (error) {
        next(error);
    }
}

async function obtenerSolicitudPorId(req, res, next) {
    try {
        const solicitudes = await Solicitud.aggregate([
            { $match: { _id: new mongoose.Types.ObjectId(req.params.id) } },
            {
                $lookup: {
                    from: 'usuarios',
                    localField: 'usuario',
                    foreignField: '_id',
                    as: 'usuarioInfo'
                }
            },
            { $unwind: { path: '$usuarioInfo', preserveNullAndEmptyArrays: true } },
            {
                $project: {
                    titulo: 1,
                    descripcion: 1,
                    categoria: 1,
                    estado: 1,
                    fechaSolicitud: 1,
                    montoSolicitado: 1,
                    usuarioNombre: '$usuarioInfo.nombre',
                    usuarioRut: '$usuarioInfo.rut',
                    usuarioCorreo: '$usuarioInfo.correo'
                }
            }
        ]);

        if (!solicitudes || solicitudes.length === 0) {
            return res.status(404).json({ mensaje: 'Solicitud no encontrada.' });
        }

        res.status(200).json(solicitudes[0]);
    } catch (error) {
        next(error);
    }
}

module.exports = {
    crearSolicitud,
    listarSolicitudes,
    obtenerSolicitudPorId
};