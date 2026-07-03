const express = require('express');
const { crearSolicitud, listarSolicitudes, obtenerSolicitudPorId } = require('../controllers/solicitudController');

const router = express.Router();

router.post('/', crearSolicitud);
router.get('/', listarSolicitudes);
router.get('/:id', obtenerSolicitudPorId);

module.exports = router;
