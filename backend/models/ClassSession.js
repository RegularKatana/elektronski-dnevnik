const { DataTypes } = require('sequelize');
const sequelize = require('../configs/databaseConfig');
const Employee = require('./Employee');
const Class = require('./Class');
const Subject = require('./Subject');

const ClassSession = sequelize.define('ClassSession', {
    classSessionId: {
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
    subjectId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Subject,
            key: 'subjectId'
        }
    },
    topic: {
        type: DataTypes.STRING,
        allowNull: false
    },
    lessonNumber: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    sessionDate: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    qrToken: {
        type: DataTypes.STRING,
        allowNull: true
    },
    isActive: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    }
}, {
    freezeTableName: true,
    timestamps: true
});

Employee.hasMany(ClassSession, { foreignKey: 'employeeId' });
ClassSession.belongsTo(Employee, { foreignKey: 'employeeId' });

Class.hasMany(ClassSession, { foreignKey: 'classId' });
ClassSession.belongsTo(Class, { foreignKey: 'classId' });

Subject.hasMany(ClassSession, { foreignKey: 'subjectId' });
ClassSession.belongsTo(Subject, { foreignKey: 'subjectId' });

module.exports = ClassSession;