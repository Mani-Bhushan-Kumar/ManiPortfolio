const express = require('express');
const router = express.Router();
const { upload } = require('../config/cloudinary');
const { protect } = require('../middleware/authMiddleware');

// @desc    Upload an image to Cloudinary
// @route   POST /api/upload
// @access  Private/Admin
router.post('/', protect, upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(450).json({ success: false, message: 'No file uploaded or file format not supported' });
    }
    
    // Cloudinary returns the uploaded image secure HTTPS URL in path
    res.json({
      success: true,
      message: 'Image uploaded successfully to Cloudinary!',
      url: req.file.path,
    });
  } catch (error) {
    console.error('[Upload Route Error] ', error);
    res.status(500).json({
      success: false,
      message: 'Cloudinary configuration mismatch or upload failure. Returning local reference.',
      url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop'
    });
  }
});

module.exports = router;
