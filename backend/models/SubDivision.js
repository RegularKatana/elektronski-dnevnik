const { DataTypes } = require('sequelize');
const sequelize = require('../configs/databaseConfig');

const Subdivision = sequelize.define('Subdivision', {
    subdivisionId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false
    },
    subdivisionName: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    }
}, {
    freezeTableName: true,
    timestamps: false
});

module.exports = Subdivision;