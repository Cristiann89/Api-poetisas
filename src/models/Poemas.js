const { DataTypes } = require('sequelize');
const sequelize = require('../database');
const Categoria = require('./Categoria');

const Poema = sequelize.define('Poema', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    titulo: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    pais: {
        type: DataTypes.STRING,
    },
    anio: {
        type: DataTypes.INTEGER,
    },
    poema: {
        type: DataTypes.TEXT('long'),
        allowNull: false,
    },
    autorId: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },  
    categoriaId: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    
}, {
    tableName: 'Poemas',
    timestamps: false,
});

module.exports = Poema;
