const { validationResult } = require('express-validator');
const { Autor, Poema } = require('../../models/associations');

module.exports = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errores: errors.array() });

    try {
        const autor = await Autor.findByPk(req.params.id, {
            include: [{ model: Poema, as: 'poemas', attributes: ['id', 'titulo', 'pais'] }]
        });
        if (!autor) return res.status(404).json({ error: 'Autor no encontrado' });
        res.json(autor);
    } catch (e) {
        res.status(500).json({ error: 'Error al buscar al autor' });
    }
};