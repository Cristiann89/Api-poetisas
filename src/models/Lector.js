const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Lector = sequelize.define('Lector', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    alias: {
        type: DataTypes.STRING,
    },
}, {
    tableName: 'Lectores',
    timestamps: false,
});

module.exports = Lector;
