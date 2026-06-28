const {Autor, Poema } = require('../../models/associations');

module.exports = async (req, res) => {
    try {
        const autores = await Autor.findAll({
            include: [{ model: Poema, as: 'poemas', attributes: ['id', 'titulo'] }]
        });
        res.json(autores);
    } catch (e) {
        
        res.status(500).json({ error: 'Error al buscar autores' });
    }
};