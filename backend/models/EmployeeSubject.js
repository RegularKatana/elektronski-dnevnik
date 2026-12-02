const { DataTypes } = require('sequelize');
const sequelize = require('../configs/databaseConfig');
const Employee = require('./Employee');
const Subject = require('./Subject');

const EmployeeSubject = sequelize.define('EmployeeSubject', {
    employeeSubjectId: {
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
    subjectId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Subject,
            key: 'subjectId'
        }
    }
}, {
    freezeTableName: true,
    timestamps: false
});

Employee.belongsToMany(Subject, { through: EmployeeSubject, foreignKey: 'employeeId' });
Subject.belongsToMany(Employee, { through: EmployeeSubject, foreignKey: 'subjectId' });
EmployeeSubject.belongsTo(Employee, { foreignKey: 'employeeId' });
EmployeeSubject.belongsTo(Subject, { foreignKey: 'subjectId' });

module.exports = EmployeeSubject;