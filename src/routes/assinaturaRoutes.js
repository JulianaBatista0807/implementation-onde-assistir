const express = require('express');
const assinaturaController = require('../controllers/assinaturaController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, assinaturaController.atualizarAssinaturas);

module.exports = router;
