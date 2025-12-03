const { sequelize, Tool, ToolPermission, Profession } = require('../models');

const addKeyanTool = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected.');

        // 1. Create the new tool
        const [tool, created] = await Tool.findOrCreate({
            where: { key: 'keyan-tool' },
            defaults: {
                key: 'keyan-tool',
                name: '可研概算参考',
                category: '项目策划'
            }
        });

        if (created) {
            console.log('New tool "可研概算参考" created.');
        } else {
            console.log('Tool "可研概算参考" already exists.');
        }

        // 2. (Optional) Assign permission to admin role (profession_id = 1 for 项目管理)
        // First, check if the permission already exists
        const adminProfession = await Profession.findOne({ where: { name: '项目管理' } });
        if (adminProfession) {
            const [permission, permCreated] = await ToolPermission.findOrCreate({
                where: {
                    profession_id: adminProfession.id,
                    tool_id: tool.id
                }
            });

            if (permCreated) {
                console.log('Permission granted to admin profession for "可研概算参考".');
            } else {
                console.log('Permission already exists for admin profession.');
            }
        } else {
            console.log('Admin profession not found.');
        }

        console.log('Tool registration completed successfully.');
        process.exit(0);
    } catch (error) {
        console.error('Error adding keyan tool:', error);
        process.exit(1);
    }
};

addKeyanTool();