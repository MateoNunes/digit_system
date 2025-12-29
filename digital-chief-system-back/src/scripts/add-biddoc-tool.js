const { sequelize, Tool, ToolPermission, Profession } = require('../models');

const addBiddocTool = async () => {
    try {
        await sequelize.authenticate();
        console.log('数据库连接成功');

        // 1. 在Tools表中插入新记录
        // 注意：模型中的字段名为key，对应数据库表中的`key`列（MySQL保留字）
        const [tool, created] = await Tool.findOrCreate({
            where: { key: 'biddoc-tool' },
            defaults: {
                key: 'biddoc-tool',
                name: '招标文件剖析',
                description: '深度分析招标文件内容，提取关键条款并进行风险评估。',
                category: '项目策划'
            }
        });

        if (created) {
            console.log('成功创建新工具: 招标文件剖析');
        } else {
            console.log('工具已存在: 招标文件剖析');
        }

        // 2. 为管理员角色 (项目管理专业) 添加访问权限
        const projectManagementProfession = await Profession.findOne({
            where: { name: '项目管理' }
        });

        if (!projectManagementProfession) {
            console.error('未找到项目管理专业');
            return;
        }

        // 检查权限是否已存在
        const [permission, permissionCreated] = await ToolPermission.findOrCreate({
            where: {
                profession_id: projectManagementProfession.id,
                tool_id: tool.id
            },
            defaults: {
                profession_id: projectManagementProfession.id,
                tool_id: tool.id
            }
        });

        if (permissionCreated) {
            console.log('成功为项目管理专业添加工具权限');
        } else {
            console.log('权限已存在');
        }

        console.log('招标文件剖析工具注册完成');
        process.exit(0);
    } catch (error) {
        console.error('注册过程中出现错误:', error);
        process.exit(1);
    }
};

addBiddocTool();