const { validationResult } = require('express-validator');
const { Categoria } = require('../../models/associations');

module.exports = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errores: errors.array() });

    try {
        const categoria = await Categoria.findByPk(req.params.id);
        if (!categoria) return res.status(404).json({ error: 'Categoría no encontrada' });
        await categoria.destroy();
        res.json({ message: 'Categoría eliminada correctamente' });
    } catch (e) {
        res.status(500).json({ error: 'Error al eliminar la categoría' });
    }
};
