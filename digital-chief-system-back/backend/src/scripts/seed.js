const { sequelize, User, Profession, Tool, ToolPermission } = require('../models');
const bcrypt = require('bcrypt');

const seedDatabase = async () => {
    try {
        await sequelize.sync({ force: true });
        console.log('Database synced.');

        // 1. Create Professions
        const professionsData = [
            { name: '结构工程', description: '负责结构设计与计算' },
            { name: '项目管理', description: '负责项目全过程管控' },
            { name: '给排水', description: '负责给排水系统设计' },
            { name: '电气', description: '负责电气系统设计' }
        ];
        const professions = await Profession.bulkCreate(professionsData);
        const professionMap = {};
        professions.forEach(p => professionMap[p.name] = p);

        // 2. Create Tools
        const toolsData = [
            { key: 'plan_feasibility', name: '可研概算参考', category: '项目策划' },
            { key: 'plan_bid', name: '招标风险剖析', category: '项目策划' },
            { key: 'schedule_network', name: '网络图生成器', category: '进度管理' },
            { key: 'doc_format', name: '资料智能排版', category: '资料汇总' },
            { key: 'report_gen', name: '汇报材料生成', category: '汇报输出' },
            { key: 'dwg_search', name: '图纸语义检索', category: '图纸施工' },
            { key: 'project_summary', name: '项目总结归档', category: '总结归档' }
        ];
        const tools = await Tool.bulkCreate(toolsData);

        // 3. Create Users
        const hashedPassword = await bcrypt.hash('2FX5pxcTwRaTmai6', 10);
        const defaultPassword = await bcrypt.hash('123456', 10);

        await User.bulkCreate([
            {
                username: 'agszzs',
                password_hash: hashedPassword,
                name: '管理员',
                role: 'admin',
                profession_id: professionMap['项目管理'].id,
                department: '技术质量部'
            },
            {
                username: 'zhangong',
                password_hash: defaultPassword,
                name: '张工',
                role: 'user',
                profession_id: professionMap['结构工程'].id,
                department: '结构工程室'
            },
            {
                username: 'lizong',
                password_hash: defaultPassword,
                name: '李总',
                role: 'admin',
                profession_id: professionMap['项目管理'].id,
                department: '技术质量部'
            }
        ]);

        // 4. Assign Permissions (Example: Project Management gets all tools)
        const pmTools = tools;
        await professionMap['项目管理'].addTools(pmTools);

        // Structure Engineering gets specific tools
        const structureTools = tools.filter(t => ['dwg_search', 'doc_format'].includes(t.key));
        await professionMap['结构工程'].addTools(structureTools);

        console.log('Seed data inserted successfully.');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
