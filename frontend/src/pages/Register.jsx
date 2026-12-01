import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import './Register.css'
import { registerMember } from '../services/api'

function Register() {
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        full_name: '',
        username: '',
        email: '',
        national_id: '',
        phone_number: '',
        password: '',
        confirm_password: '',
    })

    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleChange = (event) => {
        const { name, value } = event.target

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }))
    }

    const handleSubmit = async (event) => {
        event.preventDefault()

        setError('')
        setLoading(true)

        try {
            const response = await registerMember(formData)

            navigate('/verify-otp', {
                state: {
                    membershipNumber: response.membership_number,
                    otp: response.otp,
                },
            })
        } catch (error) {
            const data = error.response?.data

            if (data) {
                const firstError = Object.values(data)[0]

                if (Array.isArray(firstError)) {
                    setError(firstError[0])
                } else if (typeof firstError === 'string') {
                    setError(firstError)
                } else {
                    setError('Registration failed. Please check your details.')
                }
            } else {
                setError('Unable to connect to the server.')
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="register-page">

            <section className="register-section">
                <div className="container">

                    <div className="register-wrapper">

                        <div className="register-header">
                            <span className="section-label">
                                MEMBERSHIP REGISTRATION
                            </span>

                            <h1>
                                Create Your
                                <span>Member Account.</span>
                            </h1>

                            <p>
                                Complete the form below to begin your
                                Gracious SHG membership.
                            </p>
                        </div>

                        <div className="register-card">

                            {error && (
                                <div className="register-error">
                                    <i className="bi bi-exclamation-circle"></i>
                                    <span>{error}</span>
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>

                                <div className="row g-4">

                                    <div className="col-md-6">
                                        <label htmlFor="full_name">
                                            Full Name
                                        </label>

                                        <input
                                            type="text"
                                            id="full_name"
                                            name="full_name"
                                            value={formData.full_name}
                                            onChange={handleChange}
                                            placeholder="Enter your full name"
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <label htmlFor="username">
                                            Username
                                        </label>

                                        <input
                                            type="text"
                                            id="username"
                                            name="username"
                                            value={formData.username}
                                            onChange={handleChange}
                                            placeholder="Choose a username"
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <label htmlFor="email">
                                            Email Address
                                        </label>

                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="Enter your email"
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <label htmlFor="national_id">
                                            National ID
                                        </label>

                                        <input
                                            type="text"
                                            id="national_id"
                                            name="national_id"
                                            value={formData.national_id}
                                            onChange={handleChange}
                                            placeholder="Enter your National ID"
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <label htmlFor="phone_number">
                                            Phone Number
                                        </label>

                                        <input
                                            type="tel"
                                            id="phone_number"
                                            name="phone_number"
                                            value={formData.phone_number}
                                            onChange={handleChange}
                                            placeholder="e.g. 2547XXXXXXXX"
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <label htmlFor="password">
                                            Password
                                        </label>

                                        <input
                                            type="password"
                                            id="password"
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            placeholder="Create a password"
                                            required
                                        />
                                    </div>

                                    <div className="col-12">
                                        <label htmlFor="confirm_password">
                                            Confirm Password
                                        </label>

                                        <input
                                            type="password"
                                            id="confirm_password"
                                            name="confirm_password"
                                            value={formData.confirm_password}
                                            onChange={handleChange}
                                            placeholder="Confirm your password"
                                            required
                                        />
                                    </div>

                                </div>

                                <button
                                    type="submit"
                                    className="register-submit"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <span
                                                className="spinner-border spinner-border-sm"
                                                aria-hidden="true"
                                            ></span>

                                            Creating Account...
                                        </>
                                    ) : (
                                        <>
                                            Create Account
                                            <i className="bi bi-arrow-right"></i>
                                        </>
                                    )}
                                </button>

                            </form>

                            <div className="register-footer">
                                <span>
                                    Already have an account?
                                </span>

                                <Link to="/login">
                                    Member Login
                                </Link>
                            </div>

                        </div>

                    </div>

                </div>
            </section>

        </main>
    )
}

export default Register;