import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import {
  getLoans,
  createPayment,
  getPayment,
} from '../services/api'

import './MemberPayments.css'

function MemberPayments() {
  const [purpose, setPurpose] = useState('')
  const [loans, setLoans] = useState([])
  const [selectedLoan, setSelectedLoan] = useState('')
  const [amount, setAmount] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')

  const [loadingLoans, setLoadingLoans] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [paymentPending, setPaymentPending] = useState(false)

  const [paymentId, setPaymentId] = useState(null)
  const [verifiedPayment, setVerifiedPayment] = useState(null)

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (purpose !== 'loan') {
      return
    }

    const loadLoans = async () => {
      try {
        setLoadingLoans(true)
        setError('')

        const data = await getLoans()

        const activeLoans = data.filter(
          (loan) =>
            loan.status === 'active' &&
            Number(
              loan.outstanding_balance || 0
            ) > 0
        )

        setLoans(activeLoans)
      } catch (error) {
        console.error(
          'Unable to load loans:',
          error
        )

        setError(
          'Unable to load your active loans.'
        )
      } finally {
        setLoadingLoans(false)
      }
    }

    loadLoans()
  }, [purpose])

  useEffect(() => {
    if (!paymentId) {
      return
    }

    let cancelled = false
    let intervalId = null

    const checkPaymentStatus = async () => {
      try {
        const payment = await getPayment(
          paymentId
        )

        if (cancelled) {
          return
        }

        console.log(
          'Payment status:',
          payment
        )

        if (payment.status === 'completed') {
          setPaymentPending(false)
          setPaymentId(null)
          setSuccess('')

          setVerifiedPayment({
            ...payment,
            result: 'success',
          })

          return
        }

        if (payment.status === 'failed') {
          setPaymentPending(false)
          setPaymentId(null)
          setSuccess('')

          setVerifiedPayment({
            ...payment,
            result: 'failed',
          })

          return
        }
      } catch (error) {
        console.error(
          'Unable to check payment status:',
          error
        )
      }
    }

    checkPaymentStatus()

    intervalId = setInterval(
      checkPaymentStatus,
      3000
    )

    return () => {
      cancelled = true

      if (intervalId) {
        clearInterval(intervalId)
      }
    }
  }, [paymentId])

  const handlePurposeChange = (value) => {
    if (paymentPending) {
      return
    }

    setPurpose(value)
    setSelectedLoan('')
    setAmount('')
    setError('')
    setSuccess('')
    setVerifiedPayment(null)
  }

  const handleSubmit = async () => {
    setError('')
    setSuccess('')
    setVerifiedPayment(null)

    if (paymentPending) {
      return
    }

    if (!purpose) {
      setError(
        'Please select a payment purpose.'
      )
      return
    }

    if (!amount || Number(amount) <= 0) {
      setError(
        'Please enter a valid payment amount.'
      )
      return
    }

    if (
      purpose === 'loan' &&
      !selectedLoan
    ) {
      setError(
        'Please select the loan you want to repay.'
      )
      return
    }

    if (!phoneNumber.trim()) {
      setError(
        'Please enter your M-Pesa phone number.'
      )
      return
    }

    try {
      setSubmitting(true)

      const paymentResponse =
        await createPayment(
          purpose,
          amount,
          phoneNumber.trim(),
          purpose === 'loan'
            ? Number(selectedLoan)
            : null
        )

      console.log(
        'Payment initiated:',
        paymentResponse
      )

      const payment =
        paymentResponse.payment

      if (!payment || !payment.id) {
        throw new Error(
          'Payment was initiated, but no payment ID was returned.'
        )
      }

      if (payment.status === 'failed') {
        setError(
          'Unable to initiate the M-Pesa payment. Please try again.'
        )

        return
      }

      setPaymentId(payment.id)
      setPaymentPending(true)

      setSuccess(
        'Payment request sent. Please check your phone and complete the M-Pesa prompt.'
      )

      setAmount('')

    } catch (error) {
      console.error(
        'Unable to initiate payment:',
        error
      )

      setError(
        error.message ||
        'Unable to initiate payment. Please try again.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  const closePaymentModal = () => {
    setVerifiedPayment(null)
    setError('')
    setSuccess('')
  }

  const getPurposeLabel = (
    paymentPurpose
  ) => {
    if (paymentPurpose === 'savings') {
      return 'Savings'
    }

    if (paymentPurpose === 'loan') {
      return 'Loan Repayment'
    }

    if (paymentPurpose === 'membership') {
      return 'Membership Fee'
    }

    return 'Payment'
  }

  return (
    <div className="payments-page">

      <div className="payments-header">

        <div>

          <span className="payments-label">
            MEMBER PAYMENTS
          </span>

          <h1>
            Make a Payment
          </h1>

          <p>
            Select what you would like to pay for and continue securely.
          </p>

        </div>

        <Link
          to="/member/dashboard"
          className="payments-back"
        >
          <i className="bi bi-arrow-left"></i>
          Dashboard
        </Link>

      </div>

      <div className="row g-4">

        <div className="col-lg-7">

          <div className="payment-card">

            <div className="payment-card-header">

              <h2>
                Payment Purpose
              </h2>

              <p>
                What would you like to pay for?
              </p>

            </div>

            <div className="payment-options">

              <button
                type="button"
                className={`payment-option ${
                  purpose === 'savings'
                    ? 'active'
                    : ''
                }`}
                onClick={() =>
                  handlePurposeChange(
                    'savings'
                  )
                }
                disabled={paymentPending}
              >

                <div className="payment-option-icon">
                  <i className="bi bi-piggy-bank"></i>
                </div>

                <div>

                  <h3>
                    Savings
                  </h3>

                  <p>
                    Make a contribution to your savings.
                  </p>

                </div>

                <i className="bi bi-chevron-right payment-arrow"></i>

              </button>

              <button
                type="button"
                className={`payment-option ${
                  purpose === 'loan'
                    ? 'active'
                    : ''
                }`}
                onClick={() =>
                  handlePurposeChange(
                    'loan'
                  )
                }
                disabled={paymentPending}
              >

                <div className="payment-option-icon">
                  <i className="bi bi-cash-stack"></i>
                </div>

                <div>

                  <h3>
                    Loan Repayment
                  </h3>

                  <p>
                    Make a payment towards your loan.
                  </p>

                </div>

                <i className="bi bi-chevron-right payment-arrow"></i>

              </button>

              <button
                type="button"
                className={`payment-option ${
                  purpose === 'membership'
                    ? 'active'
                    : ''
                }`}
                onClick={() =>
                  handlePurposeChange(
                    'membership'
                  )
                }
                disabled={paymentPending}
              >

                <div className="payment-option-icon">
                  <i className="bi bi-person-check"></i>
                </div>

                <div>

                  <h3>
                    Membership Fee
                  </h3>

                  <p>
                    Pay your membership fee.
                  </p>

                </div>

                <i className="bi bi-chevron-right payment-arrow"></i>

              </button>

            </div>

            {purpose && (

              <div className="payment-form">

                <div className="payment-form-divider"></div>

                <h2>
                  Payment Details
                </h2>

                {error && (

                  <div className="alert alert-danger">

                    <i className="bi bi-exclamation-circle me-2"></i>

                    {error}

                  </div>

                )}

                {success && (

                  <div className="alert alert-success">

                    <i className="bi bi-check-circle me-2"></i>

                    {success}

                  </div>

                )}

                {purpose === 'loan' && (

                  <div className="payment-field">

                    <label htmlFor="loan">
                      Select Loan
                    </label>

                    <select
                      id="loan"
                      value={selectedLoan}
                      onChange={(event) => {

                        setSelectedLoan(
                          event.target.value
                        )

                        setError('')
                        setSuccess('')

                      }}
                      disabled={
                        loadingLoans ||
                        submitting ||
                        paymentPending
                      }
                    >

                      <option value="">
                        {loadingLoans
                          ? 'Loading your loans...'
                          : 'Select your loan'}
                      </option>

                      {!loadingLoans &&
                        loans.map(
                          (loan) => (

                            <option
                              key={loan.id}
                              value={loan.id}
                            >
                              Loan #{loan.id} — Outstanding{' '}
                              KSh{' '}
                              {Number(
                                loan.outstanding_balance
                              ).toLocaleString(
                                'en-KE',
                                {
                                  minimumFractionDigits: 2,
                                }
                              )}
                            </option>

                          )
                        )}

                    </select>

                    {!loadingLoans &&
                      loans.length === 0 && (

                        <small className="payment-field-note">
                          You currently have no active loan
                          with an outstanding balance.
                        </small>

                      )}

                  </div>

                )}

                <div className="payment-field">

                  <label htmlFor="amount">
                    Amount
                  </label>

                  <div className="amount-input">

                    <span>
                      KSh
                    </span>

                    <input
                      type="number"
                      id="amount"
                      min="1"
                      step="1"
                      value={amount}
                      onChange={(event) => {

                        setAmount(
                          event.target.value
                        )

                        setError('')
                        setSuccess('')

                      }}
                      placeholder="Enter amount"
                      disabled={
                        submitting ||
                        paymentPending
                      }
                    />

                  </div>

                </div>

                <div className="payment-field">

                  <label htmlFor="phone">
                    M-Pesa Phone Number
                  </label>

                  <input
                    type="tel"
                    id="phone"
                    value={phoneNumber}
                    onChange={(event) => {

                      setPhoneNumber(
                        event.target.value
                      )

                      setError('')
                      setSuccess('')

                    }}
                    placeholder="2547XXXXXXXX"
                    disabled={
                      submitting ||
                      paymentPending
                    }
                  />

                  <small className="payment-field-note">
                    Use the phone number registered with M-Pesa.
                  </small>

                </div>

                <button
                  type="button"
                  className="payment-submit"
                  onClick={handleSubmit}
                  disabled={
                    submitting ||
                    paymentPending
                  }
                >

                  {submitting ? (

                    <>

                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                        aria-hidden="true"
                      ></span>

                      Sending STK Push...

                    </>

                  ) : paymentPending ? (

                    <>

                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                        aria-hidden="true"
                      ></span>

                      Waiting for M-Pesa...

                    </>

                  ) : (

                    <>

                      Continue to M-Pesa

                      <i className="bi bi-arrow-right"></i>

                    </>

                  )}

                </button>

                <p className="payment-note">

                  <i className="bi bi-shield-check"></i>

                  {paymentPending
                    ? 'Waiting for your M-Pesa payment confirmation. Please complete the prompt on your phone.'
                    : 'You will receive an M-Pesa prompt on your phone. Complete the prompt to confirm your payment.'}

                </p>

              </div>

            )}

          </div>

        </div>

        <div className="col-lg-5">

          <div className="payment-info-card">

            <div className="payment-info-icon">
              <i className="bi bi-phone"></i>
            </div>

            <h2>
              Pay Securely
            </h2>

            <p>
              Gracious SHG payments are processed through
              M-Pesa. You will receive an STK Push directly
              on your phone.
            </p>

            <div className="payment-steps">

              <div className="payment-step">

                <span>
                  1
                </span>

                <div>

                  <strong>
                    Select payment
                  </strong>

                  <p>
                    Choose what you want to pay for.
                  </p>

                </div>

              </div>

              <div className="payment-step">

                <span>
                  2
                </span>

                <div>

                  <strong>
                    Enter amount
                  </strong>

                  <p>
                    Provide the amount you want to pay.
                  </p>

                </div>

              </div>

              <div className="payment-step">

                <span>
                  3
                </span>

                <div>

                  <strong>
                    Confirm on M-Pesa
                  </strong>

                  <p>
                    Approve the payment on your phone.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      {verifiedPayment && (

        <div className="payment-modal-backdrop">

          <div
            className={`payment-modal ${
              verifiedPayment.result === 'success'
                ? 'payment-modal-success'
                : 'payment-modal-failed'
            }`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="payment-modal-title"
          >

            <button
              type="button"
              className="payment-modal-close"
              onClick={closePaymentModal}
              aria-label="Close payment confirmation"
            >
              <i className="bi bi-x-lg"></i>
            </button>

            {verifiedPayment.result === 'success' ? (

              <>

                <div className="payment-modal-icon">

                  <i className="bi bi-check-lg"></i>

                </div>

                <span className="payment-modal-label">
                  PAYMENT VERIFIED
                </span>

                <h2 id="payment-modal-title">
                  Payment Received
                </h2>

                <p className="payment-modal-message">
                  Your payment has been successfully
                  received and recorded by Gracious SHG.
                </p>

                <div className="payment-modal-amount">

                  <span>
                    Amount Paid
                  </span>

                  <strong>
                    KSh{' '}
                    {Number(
                      verifiedPayment.amount
                    ).toLocaleString(
                      'en-KE',
                      {
                        minimumFractionDigits: 2,
                      }
                    )}
                  </strong>

                </div>

                <div className="payment-modal-details">

                  <div>

                    <span>
                      Payment Type
                    </span>

                    <strong>
                      {getPurposeLabel(
                        verifiedPayment.purpose
                      )}
                    </strong>

                  </div>

                  <div>

                    <span>
                      M-Pesa Receipt
                    </span>

                    <strong>
                      {verifiedPayment.mpesa_receipt_number ||
                        'Confirmed'}
                    </strong>

                  </div>

                </div>

                <button
                  type="button"
                  className="payment-modal-button"
                  onClick={closePaymentModal}
                >
                  Done
                  <i className="bi bi-check2"></i>
                </button>

              </>

            ) : (

              <>

                <div className="payment-modal-icon">

                  <i className="bi bi-x-lg"></i>

                </div>

                <span className="payment-modal-label">
                  PAYMENT NOT COMPLETED
                </span>

                <h2 id="payment-modal-title">
                  Payment Failed
                </h2>

                <p className="payment-modal-message">
                  We could not verify this M-Pesa payment.
                  No payment has been recorded.
                </p>

                <div className="payment-modal-details">

                  <div>

                    <span>
                      Amount
                    </span>

                    <strong>
                      KSh{' '}
                      {Number(
                        verifiedPayment.amount
                      ).toLocaleString(
                        'en-KE',
                        {
                          minimumFractionDigits: 2,
                        }
                      )}
                    </strong>

                  </div>

                  <div>

                    <span>
                      Payment Type
                    </span>

                    <strong>
                      {getPurposeLabel(
                        verifiedPayment.purpose
                      )}
                    </strong>

                  </div>

                </div>

                <button
                  type="button"
                  className="payment-modal-button"
                  onClick={closePaymentModal}
                >
                  Try Again
                  <i className="bi bi-arrow-repeat"></i>
                </button>

              </>

            )}

          </div>

        </div>

      )}

    </div>
  )
}

export default MemberPayments;