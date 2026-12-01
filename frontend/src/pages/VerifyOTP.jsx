import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

import './VerifyOTP.css'
import { verifyOTP } from '../services/api'


function VerifyOTP() {
    const navigate = useNavigate()
    const location = useLocation()

    const membershipNumber =
        location.state?.membershipNumber || ''

    const developmentOTP =
        location.state?.otp || ''

    const [otp, setOtp] = useState('')
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [loading, setLoading] = useState(false)


    const handleChange = (event) => {
        const value = event.target.value

        if (/^\d*$/.test(value) && value.length <= 6) {
            setOtp(value)
        }
    }


    const handleSubmit = async (event) => {
        event.preventDefault()

        setError('')
        setSuccess('')

        if (!membershipNumber) {
            setError(
                'Your membership information is missing. Please register again.'
            )

            return
        }

        if (otp.length !== 6) {
            setError(
                'Please enter the 6-digit verification code.'
            )

            return
        }

        setLoading(true)

        try {
            await verifyOTP(
                membershipNumber,
                otp
            )

            setSuccess(
                'Your membership has been verified successfully.'
            )

            setTimeout(() => {
                navigate('/login')
            }, 1500)

        } catch (error) {
            console.error(
                'OTP verification failed:',
                error
            )

            setError(
                error.message ||
                'Unable to verify OTP.'
            )

        } finally {
            setLoading(false)
        }
    }


    return (
        <main className="verify-otp-page">
            <section className="verify-otp-section">
                <div className="container">
                    <div className="verify-otp-wrapper">

                        <div className="verify-otp-header">
                            <span className="section-label">
                                MEMBERSHIP VERIFICATION
                            </span>

                            <h1>
                                Verify Your
                                <span>Account.</span>
                            </h1>

                            <p>
                                Enter the verification code sent
                                during your registration.
                            </p>
                        </div>


                        <div className="verify-otp-card">

                            {membershipNumber && (
                                <div className="membership-display">
                                    <span>
                                        Membership Number
                                    </span>

                                    <strong>
                                        {membershipNumber}
                                    </strong>
                                </div>
                            )}


                            {developmentOTP && (
                                <div className="development-otp">
                                    <span>
                                        Development OTP
                                    </span>

                                    <strong>
                                        {developmentOTP}
                                    </strong>
                                </div>
                            )}


                            {error && (
                                <div className="verify-otp-error">
                                    <i className="bi bi-exclamation-circle"></i>

                                    <span>
                                        {error}
                                    </span>
                                </div>
                            )}


                            {success && (
                                <div className="verify-otp-success">
                                    <i className="bi bi-check-circle"></i>

                                    <span>
                                        {success}
                                    </span>
                                </div>
                            )}


                            <form onSubmit={handleSubmit}>

                                <div className="otp-field">
                                    <label htmlFor="otp">
                                        Verification Code
                                    </label>

                                    <input
                                        type="text"
                                        id="otp"
                                        name="otp"
                                        value={otp}
                                        onChange={handleChange}
                                        placeholder="Enter 6-digit OTP"
                                        inputMode="numeric"
                                        autoComplete="one-time-code"
                                        maxLength="6"
                                        required
                                    />
                                </div>


                                <button
                                    type="submit"
                                    className="verify-otp-submit"
                                    disabled={
                                        loading ||
                                        success
                                    }
                                >
                                    {loading ? (
                                        <>
                                            <span
                                                className="spinner-border spinner-border-sm"
                                                aria-hidden="true"
                                            ></span>

                                            Verifying...
                                        </>
                                    ) : (
                                        <>
                                            Verify Account

                                            <i className="bi bi-check2"></i>
                                        </>
                                    )}
                                </button>

                            </form>


                            <div className="verify-otp-footer">
                                <span>
                                    Already verified?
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


export default VerifyOTP;