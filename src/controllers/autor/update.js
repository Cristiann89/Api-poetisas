const { validationResult } = require('express-validator');
const { Autor } = require('../../models/associations');

module.exports = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errores: errors.array() });

    try {
        const autor = await Autor.findByPk(req.params.id);
        if (!autor) return res.status(404).json({ error: 'Autor no encontrado' });
        await autor.update(req.body);
        res.json(autor);
    } catch (e) {
        res.status(500).json({ error: 'Error al actualizar el autor' });
    }
};
