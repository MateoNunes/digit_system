const { Profession } = require('../models');

exports.getAllProfessions = async (req, res) => {
    try {
        const professions = await Profession.findAll();
        res.json(professions);
    } catch (error) {
        console.error('Get all professions error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};
