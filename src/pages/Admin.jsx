import React, { useState } from 'react';
import { useProjects } from '../context/ProjectContext';
import { Trash2, Plus, Image as ImageIcon } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const Admin = () => {
  const { projects, addProject, deleteProject } = useProjects();
  const [formData, setFormData] = useState({ title: '', image: '', tags: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.image) return;

    // Basic URL validation
    try {
      new URL(formData.image);
    } catch (_) {
      alert("Please enter a valid Image URL (must start with http:// or https://)");
      return;
    }

    const newProject = {
      id: Date.now(), // Unique ID
      title: formData.title,
      image: formData.image,
      tags: formData.tags.split(',').map(tag => tag.trim()) // Convert "UI, UX" string to array
    };

    addProject(newProject);
    setFormData({ title: '', image: '', tags: '' }); // Reset form
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      deleteProject(id);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-32 px-6">
      <Helmet>
        <title>Admin Panel - Rethink IoT</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Project Admin Panel</h1>
        
        {/* ADD PROJECT FORM */}
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 mb-12">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Plus className="text-cyan-400" /> Add New Project
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold mb-2">Project Title</label>
              <input 
                type="text" 
                placeholder="e.g. Crypto Dashboard"
                className="w-full p-4 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:border-cyan-400 transition"
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
              />
            </div>
            
            <div>
              <label className="block text-sm font-bold mb-2">Image URL</label>
              <div className="flex gap-4">
                <input 
                  type="text" 
                  placeholder="Paste image link here..."
                  className="w-full p-4 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:border-cyan-400 transition"
                  value={formData.image}
                  onChange={e => setFormData({...formData, image: e.target.value})}
                />
              </div>
              <p className="text-xs text-gray-400 mt-2">Tip: Use an image address from Dribbble, Unsplash, or Imgur.</p>
            </div>

            <div>
              <label className="block text-sm font-bold mb-2">Tags (comma separated)</label>
              <input 
                type="text" 
                placeholder="UI/UX, Product Design, Mobile"
                className="w-full p-4 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:border-cyan-400 transition"
                value={formData.tags}
                onChange={e => setFormData({...formData, tags: e.target.value})}
              />
            </div>

            <button type="submit" className="bg-black text-white px-8 py-4 rounded-xl font-bold hover:bg-gray-800 transition w-full md:w-auto">
              Add Project
            </button>
          </form>
        </div>

        {/* PROJECT LIST */}
        <h2 className="text-2xl font-bold mb-6">Manage Projects</h2>
        <div className="grid gap-4 mb-20">
          {projects.map(project => (
            <div key={project.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <img src={project.image} alt="" className="w-16 h-16 rounded-lg object-cover bg-gray-100" />
                <div>
                  <h3 className="font-bold">{project.title}</h3>
                  <p className="text-sm text-gray-500">{project.tags.join(', ')}</p>
                </div>
              </div>
              <button 
                onClick={() => handleDelete(project.id)}
                className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Admin;