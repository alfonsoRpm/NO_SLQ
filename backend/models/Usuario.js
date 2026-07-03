const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
const iso3166Alpha2Regex = /^[A-Z]{2}$/;
const rutSanitizeRegex = /^[0-9]+-[0-9Kk]$/;

function validarRutChileno(value) {
    if (!value || typeof value !== 'string') return false;
    const rut = value.replace(/\./g, '').replace(/\s+/g, '').toUpperCase();
    if (!rutSanitizeRegex.test(rut)) return false;

    const [cuerpo, dv] = rut.split('-');
    let suma = 0;
    let multiplo = 2;

    for (let i = cuerpo.length - 1; i >= 0; i -= 1) {
        suma += Number(cuerpo[i]) * multiplo;
        multiplo = multiplo === 7 ? 2 : multiplo + 1;
    }

    const dvEsperado = 11 - (suma % 11);
    const dvEsperadoTexto = dvEsperado === 11 ? '0' : dvEsperado === 10 ? 'K' : String(dvEsperado);
    return dv === dvEsperadoTexto;
}

const direccionSchema = new mongoose.Schema({
    comuna: {
        type: String,
        required: [true, 'La comuna es obligatoria.']
    },
    calle: {
        type: String,
        required: [true, 'La calle es obligatoria.']
    },
    numero: {
        type: String,
        required: [true, 'El número de dirección es obligatorio.']
    },
    departamentoOficina: {
        type: String,
        required: [true, 'El departamento u oficina es obligatorio.']
    }
}, { _id: false });

const usuarioSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio.'],
        trim: true
    },
    rut: {
        type: String,
        required: [true, 'El RUT es obligatorio.'],
        unique: true,
        trim: true,
        uppercase: true,
        validate: {
            validator: validarRutChileno,
            message: 'El RUT ingresado no es válido.'
        }
    },
    correo: {
        type: String,
        required: [true, 'El correo electrónico es obligatorio.'],
        unique: true,
        trim: true,
        lowercase: true,
        validate: {
            validator(value) {
                return emailRegex.test(value);
            },
            message: 'El correo electrónico no tiene un formato válido.'
        }
    },
    telefono: {
        type: String,
        trim: true,
        default: null
    },
    fechaNacimiento: {
        type: Date,
        required: [true, 'La fecha de nacimiento es obligatoria.'],
        validate: {
            validator(value) {
                return value instanceof Date && !Number.isNaN(value.getTime()) && value < new Date();
            },
            message: 'La fecha de nacimiento debe ser anterior a la fecha actual.'
        }
    },
    nacionalidad: {
        type: String,
        required: [true, 'La nacionalidad es obligatoria.'],
        trim: true,
        uppercase: true,
        validate: [
            {
                validator(value) {
                    return iso3166Alpha2Regex.test(value);
                },
                message: 'La nacionalidad debe ser un código ISO-3166 Alpha-2 válido.'
            }
        ]
    },
    genero: {
        type: String,
        required: [true, 'El género es obligatorio.'],
        enum: {
            values: ['M', 'F', 'O'],
            message: 'El género debe ser M, F u O.'
        }
    },
    direccion: {
        type: direccionSchema,
        required: [true, 'La dirección es obligatoria.']
    },
    contrasena: {
        type: String,
        required: [true, 'La contraseña es obligatoria.']
    },
    fechaRegistro: {
        type: Date,
        default: Date.now
    },
    activo: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: false
});

usuarioSchema.pre('save', async function () {
    if (!this.isModified('contrasena')) {
        return;
    }

    const hashedPassword = await bcrypt.hash(this.contrasena, 10);
    this.contrasena = hashedPassword;
});

usuarioSchema.methods.toJSON = function () {
    const objeto = this.toObject();
    delete objeto.contrasena;
    return objeto;
};

module.exports = mongoose.model('Usuario', usuarioSchema);