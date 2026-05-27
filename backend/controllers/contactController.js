const Contact = require('../models/Contact');

// @desc    Submit contact form message
// @route   POST /api/contacts
// @access  Public
const submitContactMessage = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      res.status(400);
      throw new Error('Please fill in name, email, and message content');
    }

    const newMessage = await Contact.create({
      name,
      email,
      subject: subject || 'Portfolio Contact Inquiry',
      message,
    });

    res.status(201).json({
      success: true,
      message: 'Message submitted successfully. Thank you for reaching out!',
      data: newMessage,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all contact messages
// @route   GET /api/contacts
// @access  Private/Admin
const getContactMessages = async (req, res, next) => {
  try {
    const messages = await Contact.find({}).sort({ createdAt: -1 });
    res.json({ success: true, count: messages.length, data: messages });
  } catch (error) {
    next(error);
  }
};

// @desc    Mark contact message as read
// @route   PATCH /api/contacts/:id/read
// @access  Private/Admin
const markAsRead = async (req, res, next) => {
  try {
    const message = await Contact.findById(req.params.id);

    if (!message) {
      res.status(404);
      throw new Error('Message not found');
    }

    message.read = !message.read;
    await message.save();

    res.json({ success: true, message: `Message marked as ${message.read ? 'read' : 'unread'}`, data: message });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete contact message
// @route   DELETE /api/contacts/:id
// @access  Private/Admin
const deleteContactMessage = async (req, res, next) => {
  try {
    const message = await Contact.findById(req.params.id);

    if (!message) {
      res.status(404);
      throw new Error('Message not found');
    }

    await Contact.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: 'Message deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  submitContactMessage,
  getContactMessages,
  markAsRead,
  deleteContactMessage,
};
