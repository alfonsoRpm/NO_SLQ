const express = require('express');
const { crearUsuario, listarUsuarios, obtenerUsuarioPorId, actualizarUsuario } = require('../controllers/usuarioController');

const router = express.Router();

router.post('/', crearUsuario);
router.get('/', listarUsuarios);
router.get('/:id', obtenerUsuarioPorId);
router.patch('/:id', actualizarUsuario);

module.exports = router;
