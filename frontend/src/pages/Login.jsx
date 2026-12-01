import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import logo from '../assets/gracious-logo.png'
import { loginMember } from '../services/api'
import { useAuth } from '../context/AuthContext'

import './Login.css'


function Login() {
    const navigate = useNavigate()
    const { login } = useAuth()

    const [membershipNumber, setMembershipNumber] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (event) => {
        event.preventDefault()

        setError('')
        setLoading(true)

        try {
            const data = await loginMember(
                membershipNumber,
                password
            )

            login(data.member)

            navigate('/member/dashboard')

        } catch (error) {
            setError(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="login-page">

            <div className="login-container">

                {/* Left Side */}
                <div className="login-intro">

                    <Link to="/" className="login-logo">
                        <img
                            src={logo}
                            alt="Gracious SHG Logo"
                        />
                        <span>Gracious SHG</span>
                    </Link>

                    <div className="login-intro-content">

                        <span className="section-label">
                            MEMBER PORTAL
                        </span>

                        <h1>
                            Welcome
                            <span>Back.</span>
                        </h1>

                        <p>
                            Access your Gracious SHG account to manage
                            your savings, loans, transactions, and
                            membership information.
                        </p>

                        <div className="login-features">

                            <div>
                                <i className="bi bi-piggy-bank"></i>
                                <span>Manage your savings</span>
                            </div>

                            <div>
                                <i className="bi bi-cash-stack"></i>
                                <span>Track your loans</span>
                            </div>

                            <div>
                                <i className="bi bi-receipt"></i>
                                <span>View your transactions</span>
                            </div>

                        </div>

                    </div>

                </div>

                {/* Right Side */}
                <div className="login-form-wrapper">

                    <div className="login-form-card">

                        <div className="login-form-heading">
                            <h2>Member Login</h2>

                            <p>
                                Sign in to access your member account.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit}>

                            {error && (
                                <div className="login-error">
                                    {error}
                                </div>
                            )}

                            <div className="login-field">
                                <label htmlFor="login-identifier">
                                    Membership Number
                                </label>

                                <div className="login-input">
                                    <i className="bi bi-person"></i>

                                    <input
                                        type="text"
                                        id="login-identifier"
                                        placeholder="Enter membership number"
                                        value={membershipNumber}
                                        onChange={(event) =>
                                            setMembershipNumber(
                                                event.target.value
                                            )
                                        }
                                        required
                                    />
                                </div>
                            </div>

                            <div className="login-field">
                                <div className="login-label-row">
                                    <label htmlFor="login-password">
                                        Password
                                    </label>

                                    <Link to="/forgot-password">
                                        Forgot Password?
                                    </Link>
                                </div>

                                <div className="login-input">
                                    <i className="bi bi-lock"></i>

                                    <input
                                        type="password"
                                        id="login-password"
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(event) =>
                                            setPassword(
                                                event.target.value
                                            )
                                        }
                                        required
                                    />
                                </div>
                            </div>

                            <div className="login-options">

                                <label className="remember-me">
                                    <input type="checkbox" />
                                    <span>Remember me</span>
                                </label>

                            </div>

                            <button
                                type="submit"
                                className="login-button"
                                disabled={loading}
                            >
                                {loading ? 'Signing In...' : 'Sign In'}

                                {!loading && (
                                    <i className="bi bi-arrow-right"></i>
                                )}
                            </button>

                        </form>

                        <div className="login-divider">
                            <span>New to Gracious?</span>
                        </div>

                        <Link
                            to="/register"
                            className="join-link"
                        >
                            Become a Member
                            <i className="bi bi-arrow-right"></i>
                        </Link>

                        <Link
                            to="/"
                            className="back-home"
                        >
                            <i className="bi bi-arrow-left"></i>
                            Back to Home
                        </Link>

                    </div>

                </div>

            </div>

        </main>
    )
}

export default Login;