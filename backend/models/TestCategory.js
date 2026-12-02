const { DataTypes } = require('sequelize');
const sequelize = require('../configs/databaseConfig');

const TestCategory = sequelize.define('TestCategory', {
    testCategoryId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false
    },
    testCategoryName: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    }
}, {
    freezeTableName: true,
    timestamps: false
});

module.exports = TestCategory;