import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
// 1. IMPORT THE PROVIDER
import { ProjectProvider } from './context/ProjectContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 2. WRAP YOUR APP IN THE PROVIDER */}
    <ProjectProvider>
      <App />
    </ProjectProvider>
  </React.StrictMode>,
)