import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import Create from './pages/Create.jsx'
import Appx from './pages/Appx.jsx'
import Login from './pages/Login.jsx'
import Pagex from './pages/Pagex.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />
  },
  {
    path: "/create",
    element: <Create />
  },
  {
    path: "/*",
    element: <App />
  },
  {
    path: "/app",
    element: <Appx />
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/user",
    element: <Pagex />
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)