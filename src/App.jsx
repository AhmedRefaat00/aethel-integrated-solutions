import React from 'react'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router'
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Services from './pages/Services';
import AppLayout from './layout/AppLayout';
import Careers from './pages/Careers'; 
import './index.css';
export default function App() {
  const routes = createBrowserRouter([
    {
      path: '/',
      element: <AppLayout />,
      children: [
        {
          path: '/',
          element: <Home />,
        },
        {
          path: '/about',
          element: <About />,
        },
        {
          path: '/services',
          element: <Services />,
        },
        {
          path: '/contact',
          element: <Contact />,
        },
        {
          path: '/careers',
          element: <Careers />,
        },
      ],
    },
  ])
  return (
    <RouterProvider router={routes} />

  )
}
