const { DataTypes } = require('sequelize');
const sequelize = require('../configs/databaseConfig');

const SchoolPropertyType = sequelize.define('SchoolPropertyType', {
    schoolPropertyTypeId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false
    },
    schoolPropertyTypeName: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    }
}, {
    freezeTableName: true,
    timestamps: false
});

module.exports = SchoolPropertyType;