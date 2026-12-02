const { DataTypes } = require('sequelize');
const sequelize = require('../configs/databaseConfig');

const Subject = sequelize.define('Subject', {
    subjectId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false
    },
    subjectName: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    }
}, {
    freezeTableName: true,
    timestamps: false
});

module.exports = Subject;