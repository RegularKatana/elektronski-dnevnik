const { DataTypes } = require('sequelize');
const sequelize = require('../configs/databaseConfig');
const SchoolType = require('./SchoolType');
const SchoolPropertyType = require('./SchoolPropertyType');

const School = sequelize.define('School', {
    schoolId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    schoolName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    schoolAddress: {
        type: DataTypes.STRING,
        allowNull: false
    },
    schoolPhone: {
        type: DataTypes.STRING,
        allowNull: true
    },
    schoolTypeId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: SchoolType,
            key: 'schoolTypeId'
        }
    },
    schoolPropertyTypeId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: SchoolPropertyType,
            key: 'schoolPropertyTypeId'
        }
    }
}, {
    freezeTableName: true,
    timestamps: true
});

SchoolType.hasMany(School, { foreignKey: 'schoolTypeId' });
School.belongsTo(SchoolType, { foreignKey: 'schoolTypeId' });

SchoolPropertyType.hasMany(School, { foreignKey: 'schoolPropertyTypeId' });
School.belongsTo(SchoolPropertyType, { foreignKey: 'schoolPropertyTypeId' });

module.exports = School;