const { DataTypes } = require('sequelize');
const sequelize = require('../configs/databaseConfig');
const Class = require('./Class');
const Subject = require('./Subject');

const ClassSubject = sequelize.define('ClassSubject', {
    classSubjectId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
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
    }
}, {
    freezeTableName: true,
    timestamps: false
});

Class.belongsToMany(Subject, { through: ClassSubject, foreignKey: 'classId' });
Subject.belongsToMany(Class, { through: ClassSubject, foreignKey: 'subjectId' });
ClassSubject.belongsTo(Class, { foreignKey: 'classId' });
ClassSubject.belongsTo(Subject, { foreignKey: 'subjectId' });

module.exports = ClassSubject;