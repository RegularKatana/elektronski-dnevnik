const { DataTypes } = require('sequelize');
const sequelize = require('../configs/databaseConfig');
const Student = require('./Student');
const Subject = require('./Subject');
const Grade = require('./Grade');
const TestCategory = require('./TestCategory');
const Employee = require('./Employee');

const Test = sequelize.define('Test', {
    testId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    studentId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Student,
            key: 'studentId'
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
    gradeId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Grade,
            key: 'gradeId'
        }
    },
    testCategoryId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: TestCategory,
            key: 'testCategoryId'
        }
    },
    employeeId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: Employee,
            key: 'employeeId'
        }
    },
    testDate: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    comment: {
        type: DataTypes.STRING,
        allowNull: true
    }
}, {
    freezeTableName: true,
    timestamps: true
});

Student.hasMany(Test, { foreignKey: 'studentId', onDelete: 'CASCADE' });
Test.belongsTo(Student, { foreignKey: 'studentId' });

Subject.hasMany(Test, { foreignKey: 'subjectId' });
Test.belongsTo(Subject, { foreignKey: 'subjectId' });

Grade.hasMany(Test, { foreignKey: 'gradeId' });
Test.belongsTo(Grade, { foreignKey: 'gradeId' });

TestCategory.hasMany(Test, { foreignKey: 'testCategoryId' });
Test.belongsTo(TestCategory, { foreignKey: 'testCategoryId' });

Employee.hasMany(Test, { foreignKey: 'employeeId' });
Test.belongsTo(Employee, { foreignKey: 'employeeId' });

module.exports = Test;