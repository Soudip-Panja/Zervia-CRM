import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import 'bootstrap/dist/css/bootstrap.min.css'; 
import "bootstrap-icons/font/bootstrap-icons.css";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import App from './App.jsx'
import Leads from './pages/Leads.jsx'
import Sales from './pages/Sales.jsx'
import Agents from './pages/Agents.jsx'
import Reports from './pages/Reports.jsx'
import Settings from './pages/Settings.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />
  },
  {
    path: "/leads",
    element: <Leads />
  },
  {
    path: "/sales",
    element: <Sales />
  },
  {
    path: "/agents",
    element: <Agents />
  },
  {
    path: "/reports",
    element: <Reports />
  },
  {
    path: "/settings",
    element: <Settings />
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
