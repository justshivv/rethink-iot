import React, { createContext, useState, useContext, useEffect } from 'react';

const ProjectContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useProjects = () => useContext(ProjectContext);

export const ProjectProvider = ({ children }) => {
  // --- VERSION CONTROL ---
  // Changing this to 'v3' forces your browser to ignore old broken data
  // and load the new images below.
  const CURRENT_VERSION = 'v3'; 

  const defaultProjects = [
    {
      id: 1,
      title: "Analytics Dashboard",
      tags: ["UI/UX", "Product Design"],
      // Tech Dashboard Image
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2940&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "Smart Home Controller",
      tags: ["IoT", "Mobile App"],
      // Smart Home / Clean Interface
      image: "https://images.unsplash.com/photo-1558002038-1091a166111c?q=80&w=2970&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "NFT Marketplace",
      tags: ["Web3", "Web Design"],
      // Modern Colorful 3D Art
      image: "https://images.unsplash.com/photo-1642104704074-907c0698cbd9?q=80&w=2952&auto=format&fit=crop"
    },
    {
      id: 4,
      title: "Eco Energy Monitor",
      tags: ["Clean Tech", "Dashboard"],
      // Tablet/Device Dashboard
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop"
    }
  ];

  const [projects, setProjects] = useState(() => {
    try {
      // Check local storage for existing data
      const saved = localStorage.getItem('myProjects');
      const savedVersion = localStorage.getItem('projectsVersion');

      // ONLY use saved data if it matches Version 3
      if (saved && savedVersion === CURRENT_VERSION) {
        return JSON.parse(saved);
      } else {
        // Otherwise, load the new default images
        return defaultProjects;
      }
    } catch (e) {
      console.error('Failed to parse projects from local storage:', e);
      return defaultProjects;
    }
  });

  // Save data whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('myProjects', JSON.stringify(projects));
      localStorage.setItem('projectsVersion', CURRENT_VERSION);
    } catch (e) {
      console.error('Failed to save projects to local storage:', e);
    }
  }, [projects]);

  const addProject = (newProject) => {
    setProjects([newProject, ...projects]);
  };

  const deleteProject = (id) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  return (
    <ProjectContext.Provider value={{ projects, addProject, deleteProject }}>
      {children}
    </ProjectContext.Provider>
  );
};
