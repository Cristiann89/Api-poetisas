const Poema    = require('./Poemas');
const Autor    = require('./Autor');
const Lector   = require('./Lector');
const Categoria = require('./Categoria');

// Autor 1:N Poema
Autor.hasMany(Poema,    { foreignKey: 'autorId',     as: 'poemas'    });
Poema.belongsTo(Autor,  { foreignKey: 'autorId',     as: 'autor'     });

// Categoria 1:N Poema
Categoria.hasMany(Poema,   { foreignKey: 'categoriaId', as: 'poemas'    });
Poema.belongsTo(Categoria, { foreignKey: 'categoriaId', as: 'categoria' });

// Lector N:M Poema (favoritos)
Lector.belongsToMany(Poema,  { through: 'Favoritos', foreignKey: 'lectorId', as: 'favoritos' });
Poema.belongsToMany(Lector,  { through: 'Favoritos', foreignKey: 'poemaId',  as: 'lectores'  });

module.exports = { Poema, Autor, Lector, Categoria };
