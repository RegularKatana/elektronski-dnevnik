const { DataTypes } = require('sequelize');
const sequelize = require('../configs/databaseConfig');

const Sessions = sequelize.define('Sessions', {
    sid: {
        type: DataTypes.STRING(36),
        primaryKey: true
    },
    expires: {
        type: DataTypes.DATE,
        allowNull: true
    },
    data: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    freezeTableName: true,
    timestamps: true
});

module.exports = Sessions;