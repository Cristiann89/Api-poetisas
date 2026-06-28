const { Poema, Autor, Categoria } = require('../../models/associations');
const { validationResult } = require('express-validator');

module.exports = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errores: errors.array() });

    try {
        const poema = await Poema.findByPk(req.params.id, {
            include: [
                { model: Autor,     as: 'autor',     attributes: ['id', 'nombre', 'pais'] },
                { model: Categoria, as: 'categoria', attributes: ['id', 'nombre'] },
            ],
        });
        if (!poema) return res.status(404).json({ error: 'Poema no encontrado' });
        res.json(poema);
    } catch (e) {
        res.status(500).json({ error: 'Error al buscar el poema' });
    }
};
