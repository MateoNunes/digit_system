const sequelize = require('../config/database');
const User = require('./User');
const Profession = require('./Profession');
const Tool = require('./Tool');
const ToolPermission = require('./ToolPermission');

// Associations
Profession.hasMany(User, { foreignKey: 'profession_id' });
User.belongsTo(Profession, { foreignKey: 'profession_id' });

Profession.belongsToMany(Tool, { through: ToolPermission, foreignKey: 'profession_id' });
Tool.belongsToMany(Profession, { through: ToolPermission, foreignKey: 'tool_id' });

module.exports = {
    sequelize,
    User,
    Profession,
    Tool,
    ToolPermission
};
