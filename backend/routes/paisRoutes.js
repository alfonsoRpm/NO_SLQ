const express = require('express');
const Pais = require('../models/Pais');

const router = express.Router();

router.get('/', async (req, res, next) => {
    try {
        const paises = await Pais.find().exec();
        if (!paises || paises.length === 0) {
            return res.status(404).json({ mensaje: 'No se encontraron países registrados.' });
        }
        res.status(200).json(paises);
    } catch (error) {
        next(error);
    }
});

module.exports = router;
