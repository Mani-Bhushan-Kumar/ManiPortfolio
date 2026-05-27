const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
const User = require('./models/User');
const Project = require('./models/Project');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB().then(() => {
  // Seed initial Admin User and sample data if database is empty
  seedInitialData();
});

const app = express();

// Middleware
app.use(cors({
  origin: '*', // Allow all origins for dev/production flexibility
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Basic health check route
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'API is running smoothly!' });
});

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/projects', require('./routes/projectRoutes'));
app.use('/api/contacts', require('./routes/contactRoutes'));
app.use('/api/upload', require('./routes/uploadRoutes'));

// Custom Error Handler Middlewares
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

// Auto-seed initial administration credentials and sample projects if empty
async function seedInitialData() {
  try {
    // 1. Seed Admin User
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      const defaultUsername = process.env.ADMIN_USERNAME || 'admin';
      const defaultPassword = process.env.ADMIN_PASSWORD || 'admin12345';
      
      console.log(`[Database Seeding] No admin users found. Seeding default user...`);
      await User.create({
        username: defaultUsername,
        password: defaultPassword, // Pre-save middleware hashes it automatically
      });
      console.log(`[Database Seeding] Admin account created successfully!`);
      console.log(`[Credentials] Username: ${defaultUsername} | Password: ${defaultPassword}`);
    }

    // 2. Seed Sample Projects if empty
    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      console.log(`[Database Seeding] No projects found. Seeding sample portfolio projects...`);
      const sampleProjects = [
        {
          title: '3D Portfolio Website',
          description: 'A cutting-edge, three-dimensional portfolio application with interactive scene rendering.',
          longDescription: 'Created using React Three Fiber, Three.js, and Framer Motion, this immersive 3D experience lets visitors control a floating avatar and explore various virtual galleries exhibiting digital achievements and certificates.',
          tags: ['React', 'Three.js', 'Tailwind CSS', 'Framer Motion'],
          githubLink: 'https://github.com/example/portfolio-3d',
          liveLink: 'https://example.com/portfolio-3d',
          image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop',
          featured: true,
          order: 1,
        },
        {
          title: 'AI Product Generator',
          description: 'SaaS platform integrating OpenAI DALL-E and GPT APIs to generate beautiful product branding assets.',
          longDescription: 'Built with the MERN stack, this product leverages OpenAI API to dynamically generate names, landing page copy, marketing slogans, and realistic mockups based on brief natural language descriptions.',
          tags: ['React', 'Node.js', 'Express', 'MongoDB', 'OpenAI API'],
          githubLink: 'https://github.com/example/ai-generator',
          liveLink: 'https://example.com/ai-generator',
          image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
          featured: true,
          order: 2,
        },
        {
          title: 'Dynamic Kanban Workspace',
          description: 'A feature-rich team productivity dashboard supporting real-time workspace collaboration.',
          longDescription: 'Developed using React, Node, Socket.io, and Tailwind CSS. It supports multiple boards, interactive drag-and-drop mechanics, real-time board sync across connected team members, chat boxes, and deadline checklists.',
          tags: ['React', 'Tailwind CSS', 'Socket.io', 'Node.js'],
          githubLink: 'https://github.com/example/kanban-collab',
          liveLink: 'https://example.com/kanban-collab',
          image: 'https://images.unsplash.com/photo-1611224885990-ab7363d1f2a9?q=80&w=800&auto=format&fit=crop',
          featured: false,
          order: 3,
        }
      ];

      await Project.insertMany(sampleProjects);
      console.log(`[Database Seeding] Sample projects seeded successfully!`);
    }
  } catch (error) {
    console.error(`[Database Seeding Error] ${error.message}`);
  }
}
