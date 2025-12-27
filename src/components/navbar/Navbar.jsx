import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../../assets/logo.png'
import styles from './navbar.module.css'

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen)
    }

    const closeMenu = () => {
        setIsMenuOpen(false)
    }

    return (
        <div className={styles.navbar}>
            <div className={styles.logo}>
                <NavLink to="/" onClick={closeMenu}>
                    <img src={logo} alt="Aethel Integrated Solutions Logo" />
                </NavLink>
            </div>

            <button
                className={styles.menuToggle}
                onClick={toggleMenu}
                aria-label="Toggle navigation menu"
                aria-expanded={isMenuOpen}
            >
                <span className={styles.hamburger}>
                    <span className={isMenuOpen ? styles.hamburgerTopOpen : styles.hamburgerTop}></span>
                    <span className={isMenuOpen ? styles.hamburgerMiddleOpen : styles.hamburgerMiddle}></span>
                    <span className={isMenuOpen ? styles.hamburgerBottomOpen : styles.hamburgerBottom}></span>
                </span>
            </button>

            <nav className={`${styles.links} ${isMenuOpen ? styles.linksOpen : ''}`}>
                <NavLink
                    className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
                    to="/about"
                    onClick={closeMenu}
                >
                    About us
                </NavLink>
                <NavLink
                    className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
                    to="/services"
                    onClick={closeMenu}
                >
                    Services
                </NavLink>
                <NavLink
                    className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
                    to="/careers"
                    onClick={closeMenu}
                >
                    Careers
                </NavLink>
                <NavLink
                    className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
                    to="/contact"
                    onClick={closeMenu}
                >
                    Contact us
                </NavLink>
            </nav>
        </div>
    )
}
