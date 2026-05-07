const express = require('express');
const usuarioRoutes = require('./usuarioRoutes');
const authRoutes = require('./authRoutes');
const assinaturaRoutes = require('./assinaturaRoutes');
const buscaRoutes = require('./buscaRoutes');

const router = express.Router();

router.use('/usuarios', usuarioRoutes);
router.use('/login', authRoutes);
router.use('/plataformasUsuarios', assinaturaRoutes);
router.use('/plataforma', buscaRoutes);

module.exports = router;
