const { DataTypes } = require('sequelize');
const sequelize = require('../configs/databaseConfig');

const Role = sequelize.define('Role', {
    roleId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false
    },
    roleName: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    }
}, {
    freezeTableName: true,
    timestamps: false
});

module.exports = Role;