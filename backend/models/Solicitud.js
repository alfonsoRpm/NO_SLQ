const mongoose = require('mongoose');

const solicitudSchema = new mongoose.Schema({
    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
        required: [true, 'El usuario relacionado es obligatorio.']
    },
    titulo: {
        type: String,
        required: [true, 'El título de la solicitud es obligatorio.'],
        trim: true
    },
    descripcion: {
        type: String,
        required: [true, 'La descripción es obligatoria.'],
        trim: true
    },
    categoria: {
        type: String,
        required: [true, 'La categoría es obligatoria.'],
        enum: {
            values: ['academica', 'laboral', 'personal'],
            message: 'La categoría debe ser académica, laboral o personal.'
        }
    },
    estado: {
        type: String,
        enum: {
            values: ['pendiente', 'aprobada', 'rechazada'],
            message: 'El estado debe ser pendiente, aprobada o rechazada.'
        },
        default: 'pendiente'
    },
    fechaSolicitud: {
        type: Date,
        default: Date.now,
        required: [true, 'La fecha de solicitud es obligatoria.']
    },
    montoSolicitado: {
        type: Number,
        min: [0, 'El monto solicitado no puede ser negativo.'],
        default: 0
    }
});

module.exports = mongoose.model('Solicitud', solicitudSchema);