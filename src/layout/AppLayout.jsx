import React from 'react'
import { Link, Outlet } from 'react-router'
import Navbar from '../components/Navbar'
export default function AppLayout() {
    return (
        <div>
            <Navbar />

            <Outlet />
            <footer>
                <p>Copyright 2025</p>
            </footer>
        </div>
    )
}
