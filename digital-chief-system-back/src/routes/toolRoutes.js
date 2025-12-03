const express = require('express');
const router = express.Router();
const toolController = require('../controllers/toolController');
const authenticateToken = require('../middleware/authMiddleware');

router.get('/', authenticateToken, toolController.getTools);
router.post('/', authenticateToken, toolController.createTool);

module.exports = router;
