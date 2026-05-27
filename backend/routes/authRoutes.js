const express = require('express');
const router = express.Router();
const { loginAdmin, getAdminProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { validateLogin } = require('../middleware/validationMiddleware');

router.post('/login', validateLogin, loginAdmin);
router.get('/me', protect, getAdminProfile);

module.exports = router;
