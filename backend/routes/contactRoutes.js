const express = require('express');
const router = express.Router();
const {
  submitContactMessage,
  getContactMessages,
  markAsRead,
  deleteContactMessage,
} = require('../controllers/contactController');
const { protect } = require('../middleware/authMiddleware');
const { validateContact } = require('../middleware/validationMiddleware');

router.route('/')
  .post(validateContact, submitContactMessage)
  .get(protect, getContactMessages);

router.route('/:id')
  .delete(protect, deleteContactMessage);

router.route('/:id/read')
  .patch(protect, markAsRead);

module.exports = router;
