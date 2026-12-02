const { DataTypes } = require('sequelize');
const sequelize = require('../configs/databaseConfig');

const Conduct = sequelize.define('Conduct', {
    conductId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false
    },
    conductName: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    }
}, {
    freezeTableName: true,
    timestamps: false
});

module.exports = Conduct;