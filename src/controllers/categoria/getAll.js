const { Categoria, Poema } = require('../../models/associations');

module.exports = async (req, res) => {
    try {
        const categorias = await Categoria.findAll({
            include: [{ model: Poema, as: 'poemas', attributes: ['id', 'titulo'] }],
        });
        res.json(categorias);
    } catch (e) {
        res.status(500).json({ error: 'Error al buscar categorías' });
    }
};
