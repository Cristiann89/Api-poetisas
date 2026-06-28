const { validationResult } = require('express-validator');
const { Poema } = require('../../models/associations');

module.exports = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errores: errors.array() });

    try {
        const poema = await Poema.findByPk(req.params.id);
        if (!poema) return res.status(404).json({ error: 'Poema no encontrado' });
        await poema.destroy();
        res.json({ message: 'Poema eliminado correctamente' });
    } catch (e) {
        res.status(500).json({ error: 'Error al eliminar el poema' });
    }
};
