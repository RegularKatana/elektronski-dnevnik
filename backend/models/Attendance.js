const { DataTypes } = require('sequelize');
const sequelize = require('../configs/databaseConfig');
const ClassSession = require('./ClassSession');
const Student = require('./Student');

const Attendance = sequelize.define('Attendance', {
    attendanceId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    classSessionId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: ClassSession,
            key: 'classSessionId'
        }
    },
    studentId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Student,
            key: 'studentId'
        }
    },
    isPresent: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    },
    isExcused: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    },
    note: {
        type: DataTypes.STRING,
        allowNull: true
    }
}, {
    freezeTableName: true,
    timestamps: true
});

ClassSession.hasMany(Attendance, { foreignKey: 'classSessionId', onDelete: 'CASCADE' });
Attendance.belongsTo(ClassSession, { foreignKey: 'classSessionId' });

Student.hasMany(Attendance, { foreignKey: 'studentId', onDelete: 'CASCADE' });
Attendance.belongsTo(Student, { foreignKey: 'studentId' });

module.exports = Attendance;