import React from 'react'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router'
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import AppLayout from './layout/AppLayout';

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
          path: '/contact',
          element: <Contact />,
        },
      ],
    },
  ])
  return (
    <RouterProvider router={routes} />

  )
}
