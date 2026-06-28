const { validationResult } = require('express-validator');
const { Categoria } = require('../../models/associations');

module.exports = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errores: errors.array() });

    try {
        const nuevaCategoria = await Categoria.create(req.body);
        res.status(201).json(nuevaCategoria);
    } catch (e) {
        res.status(500).json({ error: 'Error al crear la categoría' });
    }
};
