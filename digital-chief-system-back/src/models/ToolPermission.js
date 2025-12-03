const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ToolPermission = sequelize.define('ToolPermission', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    }
});

module.exports = ToolPermission;
