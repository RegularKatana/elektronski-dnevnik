const { DataTypes } = require('sequelize');
const sequelize = require('../configs/databaseConfig');
const School = require('./School');
const Subdivision = require('./Subdivision');

const Class = sequelize.define('Class', {
    classId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    className: {
        type: DataTypes.STRING,
        allowNull: false
    },
    schoolYear: {
        type: DataTypes.STRING,
        allowNull: false
    },
    schoolId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: School,
            key: 'schoolId'
        }
    },
    subdivisionId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Subdivision,
            key: 'subdivisionId'
        }
    }
}, {
    freezeTableName: true,
    timestamps: true
});

School.hasMany(Class, { foreignKey: 'schoolId' });
Class.belongsTo(School, { foreignKey: 'schoolId' });

Subdivision.hasMany(Class, { foreignKey: 'subdivisionId' });
Class.belongsTo(Subdivision, { foreignKey: 'subdivisionId' });

module.exports = Class;