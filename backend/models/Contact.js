const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Sender name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Sender email is required'],
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email address'],
  },
  subject: {
    type: String,
    trim: true,
    default: 'Portfolio Inquiry',
  },
  message: {
    type: String,
    required: [true, 'Message content is required'],
    trim: true,
  },
  read: {
    type: Boolean,
    default: false,
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Contact', contactSchema);
