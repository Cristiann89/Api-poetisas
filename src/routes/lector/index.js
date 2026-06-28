const express = require('express');
const router  = express.Router();
const { body, param } = require('express-validator');

const getAll  = require('../../controllers/lector/getAll');
const getById = require('../../controllers/lector/getById');
const create  = require('../../controllers/lector/create');
const update  = require('../../controllers/lector/update');
const remove  = require('../../controllers/lector/delete');

const validarLector = [
    body('nombre').notEmpty().withMessage('El nombre es obligatorio'),
    body('email').isEmail().withMessage('El email debe ser válido'),
    body('alias').optional().isLength({ max: 50 }).withMessage('El alias no puede superar 50 caracteres'),
];

const validarId = [
    param('id').isInt({ min: 1 }).withMessage('El ID debe ser un número entero positivo'),
];

router.get('/',       getAll);
router.get('/:id',    validarId,                        getById);
router.post('/',      validarLector,                    create);
router.put('/:id',    [...validarId, ...validarLector], update);
router.delete('/:id', validarId,                        remove);

module.exports = router;
