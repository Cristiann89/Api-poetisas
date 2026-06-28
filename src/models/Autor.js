const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Autor = sequelize.define('Autor', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    pais: {
        type: DataTypes.STRING,
    },
    anioNacimiento: {
        type: DataTypes.INTEGER,
    },
   
}, {
    tableName: 'Autores',
    timestamps: false,
});

module.exports = Autor;
