const express = require('express');
const router  = express.Router();
const { body, param } = require('express-validator');

const getAll  = require('../../controllers/categoria/getAll');
const getById = require('../../controllers/categoria/getById');
const create  = require('../../controllers/categoria/create');
const update  = require('../../controllers/categoria/update');
const remove  = require('../../controllers/categoria/delete');

const validarCategoria = [
    body('nombre').notEmpty().withMessage('El nombre es obligatorio'),
    body('descripcion').optional().isString().withMessage('La descripción debe ser texto'),
];

const validarId = [
    param('id').isInt({ min: 1 }).withMessage('El ID debe ser un número entero positivo'),
];

router.get('/',       getAll);
router.get('/:id',    validarId,                           getById);
router.post('/',      validarCategoria,                    create);
router.put('/:id',    [...validarId, ...validarCategoria], update);
router.delete('/:id', validarId,                           remove);

module.exports = router;
