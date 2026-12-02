const { DataTypes } = require('sequelize');
const sequelize = require('../configs/databaseConfig');
const Employee = require('./Employee');
const Class = require('./Class');

const EmployeeClass = sequelize.define('EmployeeClass', {
    employeeClassId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    employeeId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Employee,
            key: 'employeeId'
        }
    },
    classId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Class,
            key: 'classId'
        }
    },
    isHomeroomTeacher: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    }
}, {
    freezeTableName: true,
    timestamps: false
});

Employee.belongsToMany(Class, { through: EmployeeClass, foreignKey: 'employeeId' });
Class.belongsToMany(Employee, { through: EmployeeClass, foreignKey: 'classId' });
EmployeeClass.belongsTo(Employee, { foreignKey: 'employeeId' });
EmployeeClass.belongsTo(Class, { foreignKey: 'classId' });

module.exports = EmployeeClass;