const mongoose = require('mongoose');

const comunaSchema = new mongoose.Schema({
    codigo: {
        type: String,
        required: true,
        trim: true
    },
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    region: {
        type: String,
        required: true,
        trim: true
    }
});

module.exports = mongoose.model('Comuna', comunaSchema);