import React from 'react'
import { Link, Outlet } from 'react-router'
import Navbar from '../components/navbar/Navbar'
export default function AppLayout() {
    return (
        <div className='container-fluid w-full'>
            <Navbar />

            <Outlet />
            <footer>
                <p>Copyright 2025</p>
            </footer>
        </div>
    )
}
