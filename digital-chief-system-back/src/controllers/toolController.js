const { Tool, Profession, User } = require('../models');

exports.getTools = async (req, res) => {
    try {
        const userId = req.user.id;
        const user = await User.findByPk(userId, {
            include: [{
                model: Profession,
                include: [{
                    model: Tool,
                    through: { attributes: [] } // Exclude join table attributes
                }]
            }]
        });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // If admin, return all tools? Or just return tools based on profession?
        // Requirement says "admin can also use user functions... permission used to control tool usage".
        // So even admin might be restricted by profession, OR admin has access to everything.
        // Let's assume for now admin has access to everything, OR we stick to profession based.
        // "Administrator can also use ordinary user functions... through profession to distinguish authority".
        // This implies admin ALSO has a profession.
        // But usually admin should see everything. Let's return profession-based tools for now.

        // If we want admin to see all tools, we can check role.
        let tools = [];
        if (user.role === 'admin') {
            tools = await Tool.findAll();
        } else {
            tools = user.Profession ? user.Profession.Tools : [];
        }

        res.json(tools);
    } catch (error) {
        console.error('Get tools error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

exports.createTool = async (req, res) => {
    // Admin only
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied' });
    }

    try {
        const { key, name, description, category } = req.body;
        const tool = await Tool.create({ key, name, description, category });
        res.status(201).json(tool);
    } catch (error) {
        console.error('Create tool error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};
