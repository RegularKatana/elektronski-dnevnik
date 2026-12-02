const { DataTypes } = require('sequelize');
const sequelize = require('../configs/databaseConfig');
const User = require('./User');
const School = require('./School');
const Class = require('./Class');
const Parent = require('./Parent');
const Conduct = require('./Conduct');

const Student = sequelize.define('Student', {
    studentId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,
        references: {
            model: User,
            key: 'userId'
        }
    },
    schoolId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: School,
            key: 'schoolId'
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
    parentId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Parent,
            key: 'parentId'
        }
    },
    conductId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 5,
        references: {
            model: Conduct,
            key: 'conductId'
        }
    },
    studentNumber: {
        type: DataTypes.STRING,
        allowNull: true
    }
}, {
    freezeTableName: true,
    timestamps: true
});

User.hasOne(Student, { foreignKey: 'userId', onDelete: 'CASCADE' });
Student.belongsTo(User, { foreignKey: 'userId' });

School.hasMany(Student, { foreignKey: 'schoolId' });
Student.belongsTo(School, { foreignKey: 'schoolId' });

Class.hasMany(Student, { foreignKey: 'classId' });
Student.belongsTo(Class, { foreignKey: 'classId' });

Parent.hasMany(Student, { foreignKey: 'parentId' });
Student.belongsTo(Parent, { foreignKey: 'parentId' });

Conduct.hasMany(Student, { foreignKey: 'conductId' });
Student.belongsTo(Conduct, { foreignKey: 'conductId' });

module.exports = Student;