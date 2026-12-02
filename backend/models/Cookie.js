const { DataTypes } = require('sequelize');
const sequelize = require('../configs/databaseConfig');
const User = require('./User');
const Role = require('./Role');

const Cookie = sequelize.define('Cookie', {
    cookieId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    cookieValue: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    roleId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Role,
            key: 'roleId'
        }
    },
    createdByUserId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: User,
            key: 'userId'
        }
    },
    expiresAt: {
        type: DataTypes.DATE,
        allowNull: false
    },
    isUsed: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    }
}, {
    freezeTableName: true,
    timestamps: true
});

Role.hasMany(Cookie, { foreignKey: 'roleId' });
Cookie.belongsTo(Role, { foreignKey: 'roleId' });

User.hasMany(Cookie, { foreignKey: 'createdByUserId' });
Cookie.belongsTo(User, { foreignKey: 'createdByUserId' });

module.exports = Cookie;