// Middleware to validate incoming request bodies
const validateLogin = (req, res, next) => {
  const { username, password } = req.body;
  if (!username || typeof username !== 'string' || username.trim().length === 0) {
    return res.status(400).json({ success: false, message: 'Valid username is required' });
  }
  if (!password || typeof password !== 'string' || password.length < 5) {
    return res.status(400).json({ success: false, message: 'Password must be at least 5 characters long' });
  }
  next();
};

const validateContact = (req, res, next) => {
  const { name, email, message } = req.body;
  
  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    return res.status(400).json({ success: false, message: 'Name is required' });
  }
  
  if (!email || typeof email !== 'string') {
    return res.status(400).json({ success: false, message: 'Email is required' });
  }
  
  const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, message: 'Please provide a valid email address' });
  }
  
  if (!message || typeof message !== 'string' || message.trim().length < 10) {
    return res.status(400).json({ success: false, message: 'Message must be at least 10 characters long' });
  }
  
  next();
};

const validateProject = (req, res, next) => {
  const { title, description } = req.body;
  
  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    return res.status(400).json({ success: false, message: 'Project title is required' });
  }
  
  if (!description || typeof description !== 'string' || description.trim().length === 0) {
    return res.status(400).json({ success: false, message: 'Short description is required' });
  }
  
  next();
};

module.exports = {
  validateLogin,
  validateContact,
  validateProject,
};
