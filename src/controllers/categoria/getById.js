const { validationResult } = require('express-validator');
const { Categoria, Poema } = require('../../models/associations');

module.exports = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errores: errors.array() });

    try {
        const categoria = await Categoria.findByPk(req.params.id, {
            include: [{ model: Poema, as: 'poemas', attributes: ['id', 'titulo', 'pais'] }],
        });
        if (!categoria) return res.status(404).json({ error: 'Categoría no encontrada' });
        res.json(categoria);
    } catch (e) {
        res.status(500).json({ error: 'Error al buscar la categoría' });
    }
};
