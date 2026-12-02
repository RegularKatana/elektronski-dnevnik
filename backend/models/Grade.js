const { DataTypes } = require('sequelize');
const sequelize = require('../configs/databaseConfig');

const Grade = sequelize.define('Grade', {
    gradeId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false
    },
    gradeValue: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    }
}, {
    freezeTableName: true,
    timestamps: false
});

module.exports = Grade;