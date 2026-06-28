const express = require('express');
const router  = express.Router();
const { body, param } = require('express-validator');

const getAll  = require('../../controllers/autor/getAll');
const getById = require('../../controllers/autor/getById');
const create  = require('../../controllers/autor/create');
const update  = require('../../controllers/autor/update');
const remove  = require('../../controllers/autor/delete');

const validarAutor = [
    body('nombre').notEmpty().withMessage('El nombre es obligatorio'),
    body('pais').notEmpty().withMessage('El pais es obligatorio'),
    body('anioNacimiento').optional().isLength({ max: 6 }).withMessage('El año debe ser en numeros'),
];

const validarId = [
    param('id').isInt({ min: 1 }).withMessage('El ID debe ser un número entero positivo'),
];

router.get('/',       getAll);
router.get('/:id',    validarId,                        getById);
router.post('/',      validarAutor,                    create);
router.put('/:id',    [...validarId, ...validarAutor], update);
router.delete('/:id', validarId,                        remove);

module.exports = router;