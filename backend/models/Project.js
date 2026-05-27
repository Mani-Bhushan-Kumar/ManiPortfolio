const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Project title is required'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Short description is required'],
    trim: true,
  },
  longDescription: {
    type: String,
    trim: true,
  },
  tags: {
    type: [String],
    default: [],
  },
  githubLink: {
    type: String,
    trim: true,
    default: '',
  },
  liveLink: {
    type: String,
    trim: true,
    default: '',
  },
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop',
  },
  featured: {
    type: Boolean,
    default: false,
  },
  order: {
    type: Number,
    default: 0,
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Project', projectSchema);
