const { validationResult } = require('express-validator');
const { Autor } = require('../../models/associations');

module.exports = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errores: errors.array() });

    try {
        const autor = await Autor.findByPk(req.params.id);
        if (!autor) return res.status(404).json({ error: 'Autor no encontrado' });
        await autor.destroy();
        res.json({ message: 'Autor eliminado correctamente' });
    } catch (e) {
        res.status(500).json({ error: 'Error al eliminar el Autor' });
    }
};
