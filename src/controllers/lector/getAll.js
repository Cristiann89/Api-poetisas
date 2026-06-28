const { Lector, Poema } = require('../../models/associations');

module.exports = async (req, res) => {
    try {
        const lectores = await Lector.findAll({
            include: [{ model: Poema, as: 'favoritos', attributes: ['id', 'titulo'] }],
        });
        res.json(lectores);
    } catch (e) {
        res.status(500).json({ error: 'Error al buscar lectores' });
    }
};
