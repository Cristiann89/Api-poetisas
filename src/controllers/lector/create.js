const { validationResult } = require('express-validator');
const { Lector } = require('../../models/associations');

module.exports = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errores: errors.array() });

    try {
        const nuevoLector = await Lector.create(req.body);
        res.status(201).json(nuevoLector);
    } catch (e) {
        res.status(500).json({ error: 'Error al crear el lector' });
    }
};
