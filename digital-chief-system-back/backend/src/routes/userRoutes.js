const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authenticateToken = require('../middleware/authMiddleware');

const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage() });

router.get('/me', authenticateToken, userController.getMe);
router.get('/export', authenticateToken, userController.exportUsers);
router.get('/import-template', authenticateToken, userController.downloadTemplate);
router.post('/import', authenticateToken, upload.single('file'), userController.importUsers);
router.get('/', authenticateToken, userController.getAllUsers);
router.post('/', authenticateToken, userController.createUser);
router.put('/:id', authenticateToken, userController.updateUser);
router.delete('/:id', authenticateToken, userController.deleteUser);

module.exports = router;
