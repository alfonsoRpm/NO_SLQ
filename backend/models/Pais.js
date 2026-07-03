const mongoose = require('mongoose');

const paisSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    iso2: {
        type: String,
        required: true,
        trim: true,
        uppercase: true
    },
    iso3: {
        type: String,
        required: true,
        trim: true,
        uppercase: true
    },
    codigoPais: {
        type: String,
        required: true,
        trim: true
    },
    nacionalidad: {
        type: String,
        required: true,
        trim: true
    }
});

module.exports = mongoose.model('Pais', paisSchema);