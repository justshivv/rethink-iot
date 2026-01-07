import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { HelmetProvider } from 'react-helmet-async';
// 1. IMPORT THE PROVIDER
import { ProjectProvider } from './context/ProjectContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HelmetProvider>
      {/* 2. WRAP YOUR APP IN THE PROVIDER */}
      <ProjectProvider>
        <App />
      </ProjectProvider>
    </HelmetProvider>
  </React.StrictMode>,
)