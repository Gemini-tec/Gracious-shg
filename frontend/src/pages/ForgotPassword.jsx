import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import logo from '../assets/gracious-logo.png'
import './ForgotPassword.css'

import {
  requestPasswordReset,
  confirmPasswordReset,
} from '../services/api'


function ForgotPassword() {
  const navigate = useNavigate()

  const [step, setStep] = useState(1)

  const [account, setAccount] = useState('')
  const [membershipNumber, setMembershipNumber] = useState('')
  const [otp, setOtp] = useState('')

  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [developmentOtp, setDevelopmentOtp] = useState('')

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [loading, setLoading] = useState(false)


  async function handleRequestReset(event) {
    event.preventDefault()

    setError('')
    setSuccess('')

    if (!account.trim()) {
      setError(
        'Please enter your phone number or membership number.'
      )

      return
    }

    setLoading(true)

    try {
      const data = await requestPasswordReset(
        account.trim()
      )

      setMembershipNumber(
        data.membership_number
      )

      /*
        Development only.

        The backend currently returns the OTP
        so we can test the password reset flow
        before connecting SMS/email delivery.
      */
      setDevelopmentOtp(
        data.otp || ''
      )

      setSuccess(
        'A password reset code has been generated.'
      )

      setStep(2)

    } catch (error) {
      setError(
        error.message ||
        'Unable to start password reset.'
      )

    } finally {
      setLoading(false)
    }
  }


  async function handleConfirmReset(event) {
    event.preventDefault()

    setError('')
    setSuccess('')

    if (!otp.trim()) {
      setError(
        'Please enter the password reset code.'
      )

      return
    }

    if (!password) {
      setError(
        'Please enter your new password.'
      )

      return
    }

    if (password.length < 8) {
      setError(
        'Your password must be at least 8 characters long.'
      )

      return
    }

    if (!confirmPassword) {
      setError(
        'Please confirm your new password.'
      )

      return
    }

    if (password !== confirmPassword) {
      setError(
        'The passwords do not match.'
      )

      return
    }

    setLoading(true)

    try {
      const data = await confirmPasswordReset(
        membershipNumber,
        otp.trim(),
        password,
        confirmPassword
      )

      setSuccess(
        data.message ||
        'Password reset successful.'
      )

      setStep(3)

    } catch (error) {
      setError(
        error.message ||
        'Unable to reset password.'
      )

    } finally {
      setLoading(false)
    }
  }


  function handleStartAgain() {
    setStep(1)

    setAccount('')
    setMembershipNumber('')
    setOtp('')

    setPassword('')
    setConfirmPassword('')

    setDevelopmentOtp('')

    setError('')
    setSuccess('')
  }


  return (
    <div className="forgot-page">

      <div className="forgot-card">

        <div className="forgot-brand">
          <img
            src={logo}
            alt="Gracious SHG Logo"
          />

          <span>
            Gracious SHG
          </span>
        </div>


        <div className="forgot-icon">
          <i className="bi bi-shield-lock"></i>
        </div>


        {step === 1 && (
          <>
            <div className="forgot-content">

              <span className="forgot-label">
                ACCOUNT RECOVERY
              </span>

              <h1>
                Forgot Your Password?
              </h1>

              <p>
                Enter the phone number or membership
                number associated with your Gracious SHG
                account. We will help you recover access
                to your account.
              </p>

            </div>


            {error && (
              <div className="forgot-error">
                <i className="bi bi-exclamation-circle"></i>

                <span>
                  {error}
                </span>
              </div>
            )}


            <form
              className="forgot-form"
              onSubmit={handleRequestReset}
            >

              <div className="forgot-field">

                <label htmlFor="account">
                  Phone Number or Membership Number
                </label>

                <div className="forgot-input">

                  <i className="bi bi-person"></i>

                  <input
                    type="text"
                    id="account"
                    value={account}
                    onChange={(event) =>
                      setAccount(event.target.value)
                    }
                    placeholder="e.g. GRAC004 or 0712345678"
                    autoComplete="username"
                    disabled={loading}
                  />

                </div>

              </div>


              <button
                type="submit"
                className="forgot-button"
                disabled={loading}
              >

                {loading ? (
                  <>
                    <span className="forgot-spinner"></span>
                    Processing...
                  </>
                ) : (
                  <>
                    Continue
                    <i className="bi bi-arrow-right"></i>
                  </>
                )}

              </button>

            </form>
          </>
        )}


        {step === 2 && (
          <>
            <div className="forgot-content">

              <span className="forgot-label">
                RESET PASSWORD
              </span>

              <h1>
                Create New Password
              </h1>

              <p>
                Enter the verification code and choose
                a new password for your Gracious SHG
                account.
              </p>

            </div>


            {success && (
              <div className="forgot-success">
                <i className="bi bi-check-circle"></i>

                <span>
                  {success}
                </span>
              </div>
            )}


            {error && (
              <div className="forgot-error">
                <i className="bi bi-exclamation-circle"></i>

                <span>
                  {error}
                </span>
              </div>
            )}


            {developmentOtp && (
              <div className="forgot-dev-otp">

                <div className="forgot-dev-otp-title">
                  <i className="bi bi-code-square"></i>
                  Development Verification Code
                </div>

                <strong>
                  {developmentOtp}
                </strong>

                <small>
                  This code is displayed for development
                  testing only.
                </small>

              </div>
            )}


            <form
              className="forgot-form"
              onSubmit={handleConfirmReset}
            >

              <div className="forgot-field">

                <label htmlFor="otp">
                  Verification Code
                </label>

                <div className="forgot-input">

                  <i className="bi bi-shield-check"></i>

                  <input
                    type="text"
                    id="otp"
                    value={otp}
                    onChange={(event) =>
                      setOtp(event.target.value)
                    }
                    placeholder="Enter 6-digit code"
                    inputMode="numeric"
                    maxLength="6"
                    autoComplete="one-time-code"
                    disabled={loading}
                  />

                </div>

              </div>


              <div className="forgot-field">

                <label htmlFor="password">
                  New Password
                </label>

                <div className="forgot-input">

                  <i className="bi bi-lock"></i>

                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(event) =>
                      setPassword(event.target.value)
                    }
                    placeholder="Enter new password"
                    autoComplete="new-password"
                    disabled={loading}
                  />

                </div>

              </div>


              <div className="forgot-field">

                <label htmlFor="confirm-password">
                  Confirm New Password
                </label>

                <div className="forgot-input">

                  <i className="bi bi-lock-fill"></i>

                  <input
                    type="password"
                    id="confirm-password"
                    value={confirmPassword}
                    onChange={(event) =>
                      setConfirmPassword(event.target.value)
                    }
                    placeholder="Confirm new password"
                    autoComplete="new-password"
                    disabled={loading}
                  />

                </div>

              </div>


              <button
                type="submit"
                className="forgot-button"
                disabled={loading}
              >

                {loading ? (
                  <>
                    <span className="forgot-spinner"></span>
                    Resetting Password...
                  </>
                ) : (
                  <>
                    Reset Password
                    <i className="bi bi-check2"></i>
                  </>
                )}

              </button>

            </form>


            <button
              type="button"
              className="forgot-secondary-button"
              onClick={handleStartAgain}
              disabled={loading}
            >
              <i className="bi bi-arrow-left"></i>
              Use Different Account
            </button>

          </>
        )}


        {step === 3 && (
          <>
            <div className="forgot-content forgot-success-content">

              <div className="forgot-success-icon">
                <i className="bi bi-check-lg"></i>
              </div>

              <span className="forgot-label">
                PASSWORD UPDATED
              </span>

              <h1>
                Password Reset Successful
              </h1>

              <p>
                Your Gracious SHG password has been
                successfully updated. You can now log in
                using your new password.
              </p>

            </div>


            <div className="forgot-success">

              <i className="bi bi-shield-check"></i>

              <span>
                Your account is secure with your new
                password.
              </span>

            </div>


            <button
              type="button"
              className="forgot-button"
              onClick={() => navigate('/login')}
            >
              Go to Member Login
              <i className="bi bi-arrow-right"></i>
            </button>

          </>
        )}


        {step !== 3 && (
          <div className="forgot-back">

            <Link to="/login">
              <i className="bi bi-arrow-left"></i>
              Back to Member Login
            </Link>

          </div>
        )}


        <div className="forgot-home">

          <Link to="/">
            Return to Gracious SHG
          </Link>

        </div>

      </div>

    </div>
  )
}


export default ForgotPassword