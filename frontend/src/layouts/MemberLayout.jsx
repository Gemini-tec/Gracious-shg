import { useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

import logo from '../assets/gracious-logo.png'
import './MemberLayout.css'


function MemberLayout() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()

    const pageTitles = {
    '/member/dashboard': 'Dashboard',
    '/member/savings': 'Savings',
    '/member/loans': 'Loans',
    '/member/transactions': 'Transactions',
    '/member/payments': 'Payments',
    '/member/profile': 'Profile',
    }

    const pageTitle =
    pageTitles[location.pathname] || 'Member Portal'

    const [menuOpen, setMenuOpen] = useState(false)


    const handleLogout = async () => {
        setMenuOpen(false)
        await logout()
        navigate('/login')
    }


    const closeMenu = () => {
        setMenuOpen(false)
    }


    return (
        <div className={`member-layout ${menuOpen ? 'menu-open' : ''}`}>

            {/* Mobile Overlay */}
            <div
                className="member-mobile-overlay"
                onClick={closeMenu}
            ></div>


            {/* Sidebar */}
            <aside className="member-sidebar">

                <div className="member-sidebar-brand">
                    <img
                        src={logo}
                        alt="Gracious SHG Logo"
                    />

                    <span>Gracious SHG</span>
                </div>


                <nav className="member-navigation">

                    <NavLink
                        to="/member/dashboard"
                        onClick={closeMenu}
                    >
                        <i className="bi bi-grid"></i>
                        <span>Dashboard</span>
                    </NavLink>

                    <NavLink
                        to="/member/savings"
                        onClick={closeMenu}
                    >
                        <i className="bi bi-piggy-bank"></i>
                        <span>Savings</span>
                    </NavLink>

                    <NavLink
                        to="/member/loans"
                        onClick={closeMenu}
                    >
                        <i className="bi bi-cash-stack"></i>
                        <span>Loans</span>
                    </NavLink>

                    <NavLink
                        to="/member/transactions"
                        onClick={closeMenu}
                    >
                        <i className="bi bi-receipt"></i>
                        <span>Transactions</span>
                    </NavLink>

                    <NavLink
                        to="/member/payments"
                        onClick={closeMenu}
                    >
                        <i className="bi bi-phone"></i>
                        <span>Payments</span>
                    </NavLink>

                    <NavLink
                        to="/member/profile"
                        onClick={closeMenu}
                    >
                        <i className="bi bi-person"></i>
                        <span>Profile</span>
                    </NavLink>

                </nav>


                <button
                    type="button"
                    className="member-logout"
                    onClick={handleLogout}
                >
                    <i className="bi bi-box-arrow-right"></i>
                    <span>Logout</span>
                </button>

            </aside>


            {/* Main Content */}
            <div className="member-main">

                <header className="member-header">

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        className={`member-menu-toggle ${menuOpen ? 'active' : ''}`}
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle member navigation"
                        aria-expanded={menuOpen}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>


                    <div className="member-header-title">
                        <span className="member-header-label">
                            MEMBER PORTAL
                        </span>

                        <h1>
                            {pageTitle}
                        </h1>
                    </div>


                    <div className="member-header-profile">

                        <div className="member-avatar">
                            <i className="bi bi-person"></i>
                        </div>

                        <div>
                            <strong>
                                {user?.full_name || 'Member'}
                            </strong>

                            <span>
                                {user?.membership_number || 'Member'}
                            </span>
                        </div>

                    </div>

                </header>


                <main className="member-content">
                    <Outlet />
                </main>

            </div>

        </div>
    )
}

export default MemberLayout;