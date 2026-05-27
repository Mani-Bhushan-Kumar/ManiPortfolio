# Premium Full-Stack Personal Portfolio Website

This repository contains a premium, state-of-the-art full-stack **Personal Portfolio Website** built using the MERN stack (**React.js, Node.js, Express.js, MongoDB**). It features a highly interactive responsive interface with a modern glassmorphic look, Framer Motion animations, dark/light theme options, project searches and tag filtering, contact submission logs, and a secure JWT-authenticated Admin Dashboard for CRUD project management.

---

## 🌟 Visual & UI features

1. **Typing Loop**: Custom React typewriter component dynamically cycling through job titles.
2. **Glassmorphism**: Elegant translucent sheets (`backdrop-blur-md bg-white/40`) with polished light-leak borders and shadows.
3. **Animations**: Framer Motion entry cascades, micro-interactions, layout morphing, and project filter list transitions.
4. **Shimmer Skeletons**: Smooth loading states for API calls.
5. **Project Search & Tag Filters**: High-performance client-side dynamic search and tags.
6. **Responsive Layouts**: Designed mobile navigation drawer and dynamic flex grids.
7. **Dark / Light Modes**: Persistent user themes with smooth color fade transitions.

---

## 📁 Repository Structure

```
c:\Notes\3rd_year_notes\Intern\
├── backend/                  # Express API Server
│   ├── config/               # Database connection parameters
│   ├── controllers/          # Business logic handlers (auth, projects, contacts)
│   ├── middleware/           # JWT protection, central error processing
│   ├── models/               # Mongoose MongoDB schemas
│   ├── routes/               # API endpoints
│   ├── .env.example          # Server environment settings
│   └── server.js             # API entrypoint (with admin auto-seeding)
├── frontend/                 # Vite + React Client
│   ├── src/
│   │   ├── components/       # Nav, Footer, Typewriter, Card, Badges
│   │   ├── context/          # Dark Theme and Auth JWT providers
│   │   ├── pages/            # Landing pages (Home, About, etc.) & Admin panel
│   │   ├── App.jsx           # Routing & global layouts
│   │   └── index.css         # Tailwind directives & glass utilities
│   ├── tailwind.config.js    # Styling parameters
│   └── vite.config.js        # Vite parameters & dev API proxies
└── README.md                 # Setup & deployment guides
```

---

## ⚙️ Local Development Setup

### Prerequisites
- [Node.js](https://nodejs.org) (v18 or higher recommended)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) (running locally on `mongodb://127.0.0.1:27017` or a remote Atlas connection string)

---

### Step 1: Database Setup
Make sure your MongoDB server is active. By default, the backend connects to `mongodb://127.0.0.1:27017/portfolio`.

---

### Step 2: Backend Setup
1. Open a terminal, go to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file (copied from `.env.example`):
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/portfolio
   JWT_SECRET=your_secret_string
   NODE_ENV=development
   ```
4. Launch backend in dev mode (uses Nodemon for hot reloading):
   ```bash
   npm run dev
   ```
   > **Note on Seeding**: The server will automatically connect to MongoDB and verify if an Admin user exists. If none is found, it automatically registers a default Admin account:
   > - **Username**: `admin`
   > - **Password**: `admin12345`
   > 
   > It also seeds three beautiful, highly detailed sample projects to display on the portfolio out of the box!

---

### Step 3: Frontend Setup
1. Open another terminal, go to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Launch frontend in dev mode:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to:
   - **Visitor View**: `http://localhost:3000`
   - **Admin Gate**: `http://localhost:3000/admin/login`

---

## 🚀 Deployment Instructions

This project is structured for easy cloud hosting.

### 🌐 Backend Deployment (e.g., Render, Railway, Heroku)
1. Set up a cloud database via **MongoDB Atlas** and retrieve the connection string.
2. Link your GitHub repository and point the build settings to the `backend` subdirectory:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
3. Configure the **Environment Variables** in your hosting dashboard:
   - `PORT`: `5000` (or let hosting assign dynamically)
   - `MONGODB_URI`: `mongodb+srv://<username>:<password>@cluster.mongodb.net/portfolio`
   - `JWT_SECRET`: A long, highly secure random key string.
   - `NODE_ENV`: `production`
   - `ADMIN_USERNAME`: Your custom admin username.
   - `ADMIN_PASSWORD`: Your custom admin password.

---

### 💻 Frontend Deployment (e.g., Vercel, Netlify)
1. Deploy your frontend React application. Set build configurations to target the `frontend` folder:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
2. Specify environment variables:
   - `VITE_API_URL`: Your deployed backend API URL (e.g. `https://your-backend-api.onrender.com`).
3. Since this is an SPA using Client Routing (`react-router-dom`), ensure you add a redirect rule to prevent 404 errors on refreshing:
   - **Vercel (`vercel.json`)**:
     ```json
     {
       "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
     }
     ```
   - **Netlify (`_redirects` file in public/):**
     ```text
     /*    /index.html   200
     ```
