const express = require('express');
const Comuna = require('../models/Comuna');

const router = express.Router();

router.get('/', async (req, res, next) => {
    try {
        const comunas = await Comuna.find().exec();
        if (!comunas || comunas.length === 0) {
            return res.status(404).json({ mensaje: 'No se encontraron comunas registradas.' });
        }
        res.status(200).json(comunas);
    } catch (error) {
        next(error);
    }
});

module.exports = router;
