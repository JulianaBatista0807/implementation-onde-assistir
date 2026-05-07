const express = require('express');
const buscaController = require('../controllers/buscaController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', authMiddleware, buscaController.buscarTitulo);

module.exports = router;
