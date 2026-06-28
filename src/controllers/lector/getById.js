const { validationResult } = require('express-validator');
const { Lector, Poema } = require('../../models/associations');

module.exports = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errores: errors.array() });

    try {
        const lector = await Lector.findByPk(req.params.id, {
            include: [{ model: Poema, as: 'favoritos', attributes: ['id', 'titulo', 'pais'] }],
        });
        if (!lector) return res.status(404).json({ error: 'Lector no encontrado' });
        res.json(lector);
    } catch (e) {
        res.status(500).json({ error: 'Error al buscar el lector' });
    }
};
