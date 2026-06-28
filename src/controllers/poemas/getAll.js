const { Poema, Autor, Categoria } = require('../../models/associations');

module.exports = async (req, res) => {
    try {
        const poemas = await Poema.findAll({
            include: [
                { model: Autor,     as: 'autor',     attributes: ['id', 'nombre', 'pais'] },
                { model: Categoria, as: 'categoria', attributes: ['id', 'nombre'] },
            ],
        });
        res.json(poemas);
    } catch (e) {
        res.status(500).json({ error: 'Error al buscar poemas' });
    }
};
