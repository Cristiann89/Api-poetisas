const { validationResult } = require('express-validator');
const { Lector } = require('../../models/associations');

module.exports = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errores: errors.array() });

    try {
        const lector = await Lector.findByPk(req.params.id);
        if (!lector) return res.status(404).json({ error: 'Lector no encontrado' });
        await lector.destroy();
        res.json({ message: 'Lector eliminado correctamente' });
    } catch (e) {
        res.status(500).json({ error: 'Error al eliminar el lector' });
    }
};
