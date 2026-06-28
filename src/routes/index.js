const express = require('express');
const router  = express.Router();

const poemasRoutes    = require('./poemas/index');
const lectorRoutes    = require('./lector/index');
const categoriaRoutes = require('./categoria/index');
const autorRoutes = require('./autor/index');

router.use('/poemas',     poemasRoutes);
router.use('/lectores',   lectorRoutes);
router.use('/categorias', categoriaRoutes);
router.use('/autores', autorRoutes);

module.exports = router;
