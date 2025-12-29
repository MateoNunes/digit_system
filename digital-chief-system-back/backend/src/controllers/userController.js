const { User, Profession } = require('../models');
const bcrypt = require('bcrypt');

// Get all users
// Get all users
exports.getAllUsers = async (req, res) => {
    try {
        const { search, role, profession_id, status, sortBy, order } = req.query;
        const { Op } = require('sequelize');

        const where = {};

        // Search (username or name)
        if (search) {
            where[Op.or] = [
                { username: { [Op.like]: `%${search}%` } },
                { name: { [Op.like]: `%${search}%` } }
            ];
        }

        // Filters
        if (role) where.role = role;
        if (profession_id) where.profession_id = profession_id;
        if (status) where.status = status;

        // Sorting
        const orderClause = [];
        if (sortBy) {
            orderClause.push([sortBy, order === 'ASC' ? 'ASC' : 'DESC']);
        } else {
            orderClause.push(['createdAt', 'DESC']);
        }

        const users = await User.findAll({
            where,
            attributes: { exclude: ['password_hash'] },
            include: [{ model: Profession }],
            order: orderClause
        });
        res.json(users);
    } catch (error) {
        console.error('Get all users error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

// Get current user
exports.getMe = async (req, res) => {
    try {
        const user = await User.findByPk(req.user.id, {
            attributes: { exclude: ['password_hash'] },
            include: [{ model: Profession }]
        });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(user);
    } catch (error) {
        console.error('Get me error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

// Create user
exports.createUser = async (req, res) => {
    try {
        const { username, password, name, role, profession_id, department } = req.body;

        // Check if username exists
        const existingUser = await User.findOne({ where: { username } });
        if (existingUser) {
            return res.status(400).json({ message: 'Username already exists' });
        }

        const password_hash = await bcrypt.hash(password, 10);

        const user = await User.create({
            username,
            password_hash,
            name,
            role,
            profession_id,
            department
        });

        res.status(201).json({ message: 'User created successfully', userId: user.id });
    } catch (error) {
        console.error('Create user error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

// Update user
exports.updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { password, name, role, profession_id, department, status } = req.body;

        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (password) {
            user.password_hash = await bcrypt.hash(password, 10);
        }
        if (name) user.name = name;
        if (role) user.role = role;
        if (profession_id) user.profession_id = profession_id;
        if (department) user.department = department;
        if (status) user.status = status;

        await user.save();

        res.json({ message: 'User updated successfully' });
    } catch (error) {
        console.error('Update user error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

// Delete user
exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByPk(id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Prevent deleting self
        if (user.id === req.user.id) {
            return res.status(400).json({ message: 'Cannot delete yourself' });
        }

        await user.destroy();
        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        console.error('Delete user error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

// Import users from Excel
exports.importUsers = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const xlsx = require('xlsx');
        const workbook = xlsx.read(req.file.buffer, { type: 'buffer' });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const data = xlsx.utils.sheet_to_json(sheet);

        let successCount = 0;
        let errorCount = 0;
        const errors = [];

        for (const row of data) {
            try {
                // Expected columns: 用户名, 姓名, 密码, 角色, 专业, 部门
                const { 用户名: username, 姓名: name, 密码: password, 角色: roleName, 专业: professionName, 部门: department } = row;

                if (!username) {
                    throw new Error('Username is required');
                }

                // Check if user exists
                const existingUser = await User.findOne({ where: { username } });
                if (existingUser) {
                    throw new Error(`User ${username} already exists`);
                }

                // Find or create profession
                let profession_id = null;
                if (professionName) {
                    const [profession] = await Profession.findOrCreate({
                        where: { name: professionName }
                    });
                    profession_id = profession.id;
                }

                // Determine role
                const role = roleName === '管理员' ? 'admin' : 'user';
                const password_hash = await bcrypt.hash(password ? String(password) : '123456', 10);

                await User.create({
                    username,
                    name,
                    password_hash,
                    role,
                    profession_id,
                    department,
                    status: 'active'
                });

                successCount++;
            } catch (err) {
                errorCount++;
                errors.push(`Row ${JSON.stringify(row)}: ${err.message}`);
            }
        }

        res.json({
            message: `Import completed. Success: ${successCount}, Failed: ${errorCount}`,
            errors
        });

    } catch (error) {
        console.error('Import users error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

// Export users to Excel
exports.exportUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            include: [{ model: Profession }],
            order: [['createdAt', 'DESC']]
        });

        const data = users.map(u => ({
            'ID': u.id,
            '用户名': u.username,
            '姓名': u.name,
            '角色': u.role === 'admin' ? '管理员' : '普通用户',
            '专业': u.Profession ? u.Profession.name : '',
            '部门': u.department,
            '状态': u.status === 'active' ? '正常' : '停用',
            '最后登录': u.last_login ? new Date(u.last_login).toLocaleString() : ''
        }));

        const xlsx = require('xlsx');
        const workbook = xlsx.utils.book_new();
        const worksheet = xlsx.utils.json_to_sheet(data);
        xlsx.utils.book_append_sheet(workbook, worksheet, 'Users');

        const buffer = xlsx.write(workbook, { type: 'buffer', bookType: 'xlsx' });

        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', 'attachment; filename="users.xlsx"');
        res.send(buffer);

    } catch (error) {
        console.error('Export users error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

// Download import template
exports.downloadTemplate = async (req, res) => {
    try {
        const data = [
            {
                '用户名': 'test_user',
                '姓名': '测试用户',
                '密码': '123456',
                '角色': '普通用户', // or 管理员
                '专业': '结构工程',
                '部门': '测试部'
            }
        ];

        const xlsx = require('xlsx');
        const workbook = xlsx.utils.book_new();
        const worksheet = xlsx.utils.json_to_sheet(data);

        // Add comments or instructions if needed

        xlsx.utils.book_append_sheet(workbook, worksheet, 'Template');

        const buffer = xlsx.write(workbook, { type: 'buffer', bookType: 'xlsx' });

        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', 'attachment; filename="user_import_template.xlsx"');
        res.send(buffer);

    } catch (error) {
        console.error('Download template error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

