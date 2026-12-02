const { DataTypes } = require('sequelize');
const sequelize = require('../configs/databaseConfig');

const SchoolType = sequelize.define('SchoolType', {
    schoolTypeId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false
    },
    schoolTypeName: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    }
}, {
    freezeTableName: true,
    timestamps: false
});

module.exports = SchoolType;