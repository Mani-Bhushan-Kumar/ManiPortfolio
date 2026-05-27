import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, Plus, Pencil, Trash2, Mail, MailOpen, LogOut, CheckCircle, 
  Settings, FolderKanban, Eye, ExternalLink, X, PlusCircle, AlertCircle, Sparkles, LogIn, Laptop
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { admin, token, logout } = useAuth();
  const navigate = useNavigate();

  // Active View Tab: 'projects' | 'inbox'
  const [activeTab, setActiveTab] = useState('projects');
  
  // Data States
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState('');

  // Modal Control States
  const [showModal, setShowModal] = useState(false);
  const [currentProject, setCurrentProject] = useState(null); // If set, edit mode. Else, create mode.
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    longDescription: '',
    tagsString: '',
    githubLink: '',
    liveLink: '',
    image: '',
    featured: false,
    order: 0
  });

  // Modal Submit States
  const [submitting, setSubmitting] = useState(false);
  const [uploadingFile, setUploadingFile] = useState(false);

  // File Upload Handler for Cloudinary Integration
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingFile(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      const data = await response.json();
      if (data.success) {
        setProjectForm(prev => ({ ...prev, image: data.url }));
      } else {
        alert(data.message || 'Cloudinary image upload failed. Reverting to backup.');
      }
    } catch (err) {
      console.error('[Cloudinary Upload Request Error] ', err);
      alert('Upload failed due to connection error. Using Unsplash placeholder.');
    } finally {
      setUploadingFile(false);
    }
  };

  // Fetch Dashboard Stats and Lists
  const fetchData = async () => {
    setLoading(true);
    setApiError('');
    try {
      // Fetch Projects
      const projRes = await fetch('/api/projects');
      const projData = await projRes.json();
      if (projData.success) {
        setProjects(projData.data);
      }

      // Fetch Inbox Messages (Protected)
      const msgRes = await fetch('/api/contacts', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const msgData = await msgRes.json();
      if (msgData.success) {
        setMessages(msgData.data);
      } else {
        throw new Error(msgData.message || 'Failed to fetch messages');
      }
    } catch (err) {
      console.error(err);
      setApiError(err.message || 'Authorization failed. Please log in again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [token]);

  // Open Add/Edit Modal
  const openModal = (proj = null) => {
    if (proj) {
      // Edit mode
      setCurrentProject(proj);
      setProjectForm({
        title: proj.title,
        description: proj.description,
        longDescription: proj.longDescription || '',
        tagsString: proj.tags ? proj.tags.join(', ') : '',
        githubLink: proj.githubLink || '',
        liveLink: proj.liveLink || '',
        image: proj.image || '',
        featured: proj.featured || false,
        order: proj.order || 0
      });
    } else {
      // Create mode
      setCurrentProject(null);
      setProjectForm({
        title: '',
        description: '',
        longDescription: '',
        tagsString: '',
        githubLink: '',
        liveLink: '',
        image: '',
        featured: false,
        order: 0
      });
    }
    setShowModal(true);
  };

  // Handle Form Submission (Create or Edit Project)
  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    if (!projectForm.title || !projectForm.description) {
      alert('Please fill in title and short description.');
      return;
    }

    setSubmitting(true);

    // Format tags from comma-separated string
    const tags = projectForm.tagsString
      ? projectForm.tagsString.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0)
      : [];

    const projectData = {
      ...projectForm,
      tags
    };

    try {
      const url = currentProject ? `/api/projects/${currentProject._id}` : '/api/projects';
      const method = currentProject ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(projectData)
      });

      const result = await response.json();

      if (result.success) {
        setShowModal(false);
        fetchData(); // Reload list
      } else {
        alert(result.message || 'Failed to save project.');
      }
    } catch (err) {
      console.error(err);
      alert('Network error while saving project.');
    } finally {
      setSubmitting(false);
    }
  };

  // Handle Project Deletion
  const handleProjectDelete = async (id) => {
    if (!window.confirm('Are you absolutely sure you want to delete this project?')) return;

    try {
      const response = await fetch(`/api/projects/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const result = await response.json();
      if (result.success) {
        fetchData();
      } else {
        alert(result.message || 'Failed to delete project');
      }
    } catch (err) {
      console.error(err);
      alert('Network error while deleting project');
    }
  };

  // Handle Toggle Read on Message
  const handleToggleRead = async (id) => {
    try {
      const response = await fetch(`/api/contacts/${id}/read`, {
        method: 'PATCH',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const result = await response.json();
      if (result.success) {
        setMessages(prev => prev.map(m => m._id === id ? { ...m, read: !m.read } : m));
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Handle Delete Message
  const handleMessageDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;

    try {
      const response = await fetch(`/api/contacts/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const result = await response.json();
      if (result.success) {
        setMessages(prev => prev.filter(m => m._id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Calculate statistics
  const unreadMessagesCount = messages.filter(m => !m.read).length;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-6">

        {/* Dashboard Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 border-b border-slate-200 dark:border-slate-800/80 pb-6">
          <div className="flex items-center space-x-3">
            <span className="p-2.5 rounded-xl bg-primary-100 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400">
              <LayoutDashboard className="w-6 h-6" />
            </span>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Admin Console</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Logged in as <strong className="text-slate-700 dark:text-slate-200">@{admin?.username}</strong>
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={() => navigate('/')}
              className="flex items-center space-x-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <Laptop className="w-3.5 h-3.5" />
              <span>Preview Site</span>
            </button>
            <button
              onClick={logout}
              className="flex items-center space-x-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Dynamic API Error Banner */}
        {apiError && (
          <div className="flex items-start space-x-3 p-4 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800/35 text-red-700 dark:text-red-400 text-sm mb-8">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <div>
              <h4 className="font-bold">Authorization Error</h4>
              <p className="text-xs mt-1">{apiError}</p>
            </div>
          </div>
        )}

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          {/* Total Projects Card */}
          <div className="glass-card p-6 rounded-2xl border border-slate-200/50 dark:border-white/5 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Total Projects</p>
              <h3 className="text-3xl font-extrabold text-slate-850 dark:text-white mt-2">{projects.length}</h3>
            </div>
            <span className="p-3 rounded-xl bg-primary-50 dark:bg-primary-950/30 text-primary-650 dark:text-primary-400">
              <FolderKanban className="w-5 h-5" />
            </span>
          </div>

          {/* Inbox Inquiries */}
          <div className="glass-card p-6 rounded-2xl border border-slate-200/50 dark:border-white/5 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Total Inbox</p>
              <h3 className="text-3xl font-extrabold text-slate-850 dark:text-white mt-2">{messages.length}</h3>
            </div>
            <span className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 text-indigo-650 dark:text-indigo-400">
              <Mail className="w-5 h-5" />
            </span>
          </div>

          {/* Unread Inquiries */}
          <div className="glass-card p-6 rounded-2xl border border-slate-200/50 dark:border-white/5 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Unread Messages</p>
              <h3 className={`text-3xl font-extrabold mt-2 ${unreadMessagesCount > 0 ? 'text-violet-650 dark:text-violet-400' : 'text-slate-800 dark:text-white'}`}>
                {unreadMessagesCount}
              </h3>
            </div>
            <span className={`p-3 rounded-xl ${unreadMessagesCount > 0 ? 'bg-violet-50 dark:bg-violet-950/30 text-violet-650 dark:text-violet-400' : 'bg-slate-100 dark:bg-slate-900 text-slate-400'}`}>
              <Eye className="w-5 h-5" />
            </span>
          </div>
        </div>

        {/* Tab Switcher & Action bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          {/* Tabs buttons */}
          <div className="flex items-center space-x-2 bg-slate-200/60 dark:bg-slate-900/60 p-1.5 rounded-xl border border-slate-250 dark:border-slate-850/50 shadow-inner">
            <button
              onClick={() => setActiveTab('projects')}
              className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
                activeTab === 'projects'
                  ? 'bg-white dark:bg-slate-800 text-primary-650 dark:text-primary-400 shadow-sm scale-102'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-250'
              }`}
            >
              <FolderKanban className="w-3.5 h-3.5" />
              <span>Projects ({projects.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('inbox')}
              className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
                activeTab === 'inbox'
                  ? 'bg-white dark:bg-slate-800 text-primary-650 dark:text-primary-400 shadow-sm scale-102'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-250'
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Inbox Inquiries ({unreadMessagesCount})</span>
            </button>
          </div>

          {/* Action button (Only shows when Projects Tab is active) */}
          {activeTab === 'projects' && (
            <button
              onClick={() => openModal()}
              className="flex items-center space-x-1.5 px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold shadow-md shadow-primary-500/10 cursor-pointer hover:scale-103 transition-transform"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Project</span>
            </button>
          )}
        </div>

        {/* Core Lists Content */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-primary-600 dark:text-primary-400" />
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-4 font-semibold">Retrieving dashboard records...</p>
          </div>
        ) : (
          <div className="min-h-[400px]">
            {/* PROJECTS VIEW */}
            {activeTab === 'projects' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((proj) => (
                  <div key={proj._id} className="glass-card rounded-2xl overflow-hidden border border-slate-200/50 dark:border-white/5 flex flex-col group relative">
                    {/* Project order / featured badge */}
                    <div className="absolute top-3 left-3 z-10 flex gap-1.5">
                      {proj.featured && (
                        <span className="flex items-center space-x-1 text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-amber-500 text-white shadow-sm">
                          <Sparkles className="w-2.5 h-2.5" />
                          <span>Featured</span>
                        </span>
                      )}
                      <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-slate-800 text-white shadow-sm">
                        Order: {proj.order}
                      </span>
                    </div>

                    {/* Thumbnail panel */}
                    <div className="aspect-video relative overflow-hidden bg-slate-100 dark:bg-slate-900 border-b border-slate-200/55 dark:border-slate-800/40">
                      <img src={proj.image} alt={proj.title} className="w-full h-full object-cover" />
                    </div>

                    {/* Details panel */}
                    <div className="p-5 flex-grow flex flex-col justify-between">
                      <div>
                        <h4 className="text-lg font-bold text-slate-850 dark:text-white line-clamp-1">{proj.title}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">{proj.description}</p>
                        
                        {/* Tags preview */}
                        <div className="flex flex-wrap gap-1.5 mt-4">
                          {proj.tags?.slice(0, 3).map((tag, idx) => (
                            <span key={idx} className="text-[9px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-450 px-2 py-0.5 rounded">
                              {tag}
                            </span>
                          ))}
                          {proj.tags?.length > 3 && (
                            <span className="text-[9px] text-slate-400 font-bold px-1.5">+{proj.tags.length - 3}</span>
                          )}
                        </div>
                      </div>

                      {/* Card Operations */}
                      <div className="flex items-center justify-between border-t border-slate-200/55 dark:border-slate-800/40 mt-5 pt-4">
                        <div className="flex space-x-1">
                          {proj.githubLink && (
                            <a href={proj.githubLink} target="_blank" rel="noopener noreferrer" className="p-1.5 text-slate-500 hover:text-slate-800 dark:hover:text-white" title="GitHub">
                              <FolderKanban className="w-4 h-4" />
                            </a>
                          )}
                          {proj.liveLink && (
                            <a href={proj.liveLink} target="_blank" rel="noopener noreferrer" className="p-1.5 text-slate-500 hover:text-slate-800 dark:hover:text-white" title="Live Demo">
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>

                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => openModal(proj)}
                            className="flex items-center space-x-1 px-3 py-1.5 text-[10px] font-bold rounded-lg border border-slate-350 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-650 dark:text-slate-300 transition-colors cursor-pointer"
                          >
                            <Pencil className="w-3 h-3" />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => handleProjectDelete(proj._id)}
                            className="flex items-center space-x-1 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-red-50 dark:bg-red-950/20 text-red-650 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {projects.length === 0 && (
                  <div className="col-span-full py-16 text-center glass-card rounded-2xl max-w-md mx-auto">
                    <FolderKanban className="w-8 h-8 mx-auto text-slate-400" />
                    <h4 className="font-bold text-slate-800 dark:text-white mt-4">No Projects Seeded</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 max-w-xs mx-auto">
                      Click the 'Add New Project' button to upload your very first portfolio showcase!
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* INBOX VIEW */}
            {activeTab === 'inbox' && (
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg._id}
                    className={`glass-card p-6 rounded-2xl border transition-all duration-300 ${
                      msg.read 
                        ? 'border-slate-200/50 dark:border-white/5 opacity-75' 
                        : 'border-primary-500/30 dark:border-primary-500/20 shadow-md shadow-primary-500/5'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => handleToggleRead(msg._id)}
                          className={`p-2.5 rounded-xl transition-colors cursor-pointer ${
                            msg.read 
                              ? 'bg-slate-100 dark:bg-slate-800 text-slate-450' 
                              : 'bg-primary-100 dark:bg-primary-950/40 text-primary-650 dark:text-primary-400 animate-pulse'
                          }`}
                          title={msg.read ? 'Mark as Unread' : 'Mark as Read'}
                        >
                          {msg.read ? <MailOpen className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
                        </button>
                        <div>
                          <h4 className="text-sm font-extrabold text-slate-850 dark:text-white flex items-center gap-2">
                            <span>{msg.name}</span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 border border-slate-200/20">
                              {msg.email}
                            </span>
                          </h4>
                          <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 mt-1">
                            Subject: <strong className="text-slate-650 dark:text-slate-300">{msg.subject}</strong>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 shrink-0">
                        <span className="text-[10px] font-bold text-slate-450 dark:text-slate-500">
                          {new Date(msg.createdAt).toLocaleDateString()} at {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        <button
                          onClick={() => handleMessageDelete(msg._id)}
                          className="p-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
                          title="Delete message"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-350 leading-relaxed pl-12 whitespace-pre-line bg-slate-50/50 dark:bg-slate-900/20 p-4 rounded-xl border border-slate-100 dark:border-slate-850/30">
                      {msg.message}
                    </p>
                  </div>
                ))}

                {messages.length === 0 && (
                  <div className="py-16 text-center glass-card rounded-2xl max-w-md mx-auto">
                    <MailOpen className="w-8 h-8 mx-auto text-slate-400" />
                    <h4 className="font-bold text-slate-800 dark:text-white mt-4">Inbox is Empty</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 max-w-xs mx-auto">
                      All caught up! No visitor message queries have been submitted yet.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

      </div>

      {/* Dynamic Project Creator/Editor Drawer (Glassmorphic Modal Popup) */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop Mask */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-slate-950/40 backdrop-blur-xs"
            ></motion.div>

            {/* Modal Body Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass-card w-full max-w-2xl rounded-3xl border border-white/20 dark:border-white/5 overflow-hidden shadow-2xl relative z-10 max-h-[90vh] flex flex-col"
            >
              {/* Modal Header */}
              <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="p-1.5 rounded-lg bg-primary-100 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400">
                    <Settings className="w-4 h-4" />
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    {currentProject ? 'Modify Project Credentials' : 'Register New Showpiece'}
                  </h3>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Form Body */}
              <form onSubmit={handleProjectSubmit} className="p-6 overflow-y-auto space-y-5 flex-grow">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Title */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Project Title</label>
                    <input
                      type="text"
                      required
                      value={projectForm.title}
                      onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                      placeholder="e.g. 3D Crypto Dashboard"
                      className="w-full px-4 py-2.5 text-xs rounded-xl glass-input text-slate-800 dark:text-slate-100 placeholder-slate-450 focus:outline-none transition-all duration-200"
                    />
                  </div>

                  {/* Tech Tags */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Technologies (Comma separated)</label>
                    <input
                      type="text"
                      value={projectForm.tagsString}
                      onChange={(e) => setProjectForm({ ...projectForm, tagsString: e.target.value })}
                      placeholder="React, Tailwind, Node.js, Express"
                      className="w-full px-4 py-2.5 text-xs rounded-xl glass-input text-slate-800 dark:text-slate-100 placeholder-slate-450 focus:outline-none transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Short Description */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Short Description</label>
                  <input
                    type="text"
                    required
                    value={projectForm.description}
                    onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                    placeholder="Provide a concise one-line summary of this project..."
                    className="w-full px-4 py-2.5 text-xs rounded-xl glass-input text-slate-800 dark:text-slate-100 placeholder-slate-450 focus:outline-none transition-all duration-200"
                  />
                </div>

                {/* Long Description */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Detailed Case Description</label>
                  <textarea
                    rows="3"
                    value={projectForm.longDescription}
                    onChange={(e) => setProjectForm({ ...projectForm, longDescription: e.target.value })}
                    placeholder="Detail the architecture, package frameworks, and design choices..."
                    className="w-full px-4 py-2.5 text-xs rounded-xl glass-input text-slate-800 dark:text-slate-100 placeholder-slate-450 focus:outline-none transition-all duration-200 resize-none"
                  ></textarea>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* GitHub Repo */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">GitHub Repository URL</label>
                    <input
                      type="url"
                      value={projectForm.githubLink}
                      onChange={(e) => setProjectForm({ ...projectForm, githubLink: e.target.value })}
                      placeholder="https://github.com/username/project"
                      className="w-full px-4 py-2.5 text-xs rounded-xl glass-input text-slate-800 dark:text-slate-100 placeholder-slate-450 focus:outline-none transition-all duration-200"
                    />
                  </div>

                  {/* Live Link */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Live Demo URL</label>
                    <input
                      type="url"
                      value={projectForm.liveLink}
                      onChange={(e) => setProjectForm({ ...projectForm, liveLink: e.target.value })}
                      placeholder="https://project-demo.com"
                      className="w-full px-4 py-2.5 text-xs rounded-xl glass-input text-slate-800 dark:text-slate-100 placeholder-slate-450 focus:outline-none transition-all duration-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-end">
                  {/* Project image url */}
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Project Cover Image</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={projectForm.image}
                        onChange={(e) => setProjectForm({ ...projectForm, image: e.target.value })}
                        placeholder="Paste URL or upload a file..."
                        className="flex-grow px-4 py-2.5 text-xs rounded-xl glass-input text-slate-800 dark:text-slate-100 placeholder-slate-450 focus:outline-none transition-all duration-200"
                      />
                      <label className="cursor-pointer flex items-center justify-center px-4 py-2.5 text-xs font-bold rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-350 transition-colors shrink-0 select-none">
                        {uploadingFile ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-primary-500" />
                        ) : (
                          <span>Upload File</span>
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          disabled={uploadingFile}
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Ordering Index */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Display Order Index</label>
                    <input
                      type="number"
                      value={projectForm.order}
                      onChange={(e) => setProjectForm({ ...projectForm, order: parseInt(e.target.value) || 0 })}
                      className="w-full px-4 py-2.5 text-xs rounded-xl glass-input text-slate-800 dark:text-slate-100 focus:outline-none transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Featured Switcher */}
                <div className="flex items-center space-x-3 p-3 bg-slate-100/60 dark:bg-slate-900/60 rounded-xl border border-slate-200/30 dark:border-white/5">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={projectForm.featured}
                    onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })}
                    className="w-4 h-4 text-primary-650 bg-slate-100 border-slate-350 rounded focus:ring-primary-500 cursor-pointer"
                  />
                  <label htmlFor="featured" className="text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer select-none">
                    Feature this project prominently (Featured Badge display)
                  </label>
                </div>

                {/* Submit panel buttons */}
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-250 dark:border-slate-850/50 mt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-5 py-2.5 text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-850 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex items-center space-x-1.5 px-6 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 disabled:bg-primary-650 text-white font-bold text-xs shadow-md shadow-primary-500/10 cursor-pointer disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Saving records...</span>
                      </>
                    ) : (
                      <span>Save Project</span>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Dashboard;
