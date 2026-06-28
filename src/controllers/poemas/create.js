const { validationResult } = require('express-validator');
const { Poema } = require('../../models/associations');

module.exports = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errores: errors.array() });

    try {
        const nuevoPoema = await Poema.create(req.body);
        res.status(201).json(nuevoPoema);
    } catch (e) {
        res.status(500).json({ error: 'Error al crear el poema' });
    }
};
