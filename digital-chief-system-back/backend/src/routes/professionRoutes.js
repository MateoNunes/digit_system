const express = require('express');
const router = express.Router();
const professionController = require('../controllers/professionController');
const authenticateToken = require('../middleware/authMiddleware');

router.get('/', authenticateToken, professionController.getAllProfessions);

module.exports = router;
