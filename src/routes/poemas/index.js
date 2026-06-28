const express = require('express');
const router  = express.Router();
const { body, param } = require('express-validator');

const getAll  = require('../../controllers/poemas/getAll');
const getById = require('../../controllers/poemas/getById');
const create  = require('../../controllers/poemas/create');
const update  = require('../../controllers/poemas/update');
const remove  = require('../../controllers/poemas/delete');

const validarPoema = [
    body('titulo').notEmpty().withMessage('El título es obligatorio'),
    body('poema').notEmpty().withMessage('El contenido del poema es obligatorio'),
    body('pais').optional().isString().withMessage('El país debe ser texto'),
    body('anio').optional().isInt({ min: 0, max: 2100 }).withMessage('El año debe ser un número válido'),
    body('autorId').optional().isInt({ min: 1 }).withMessage('El autorId debe ser un número válido'),
    body('categoriaId').optional().isInt({ min: 1 }).withMessage('El categoriaId debe ser un número válido'),
];

const validarId = [
    param('id').isInt({ min: 1 }).withMessage('El ID debe ser un número entero positivo'),
];

router.get('/',       getAll);
router.get('/:id',    validarId,                       getById);
router.post('/',      validarPoema,                    create);
router.put('/:id',    [...validarId, ...validarPoema], update);
router.delete('/:id', validarId,                       remove);

module.exports = router;
