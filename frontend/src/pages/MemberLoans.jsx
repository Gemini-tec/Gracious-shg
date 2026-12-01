import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import { getLoans } from '../services/api'

import './MemberLoans.css'

function MemberLoans() {
    const [loans, setLoans] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const loadLoans = async () => {
            try {
                setError('')

                const data = await getLoans()

                setLoans(data)
            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }

        loadLoans()
    }, [])

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat(
            'en-KE',
            {
                style: 'currency',
                currency: 'KES',
                minimumFractionDigits: 2,
            }
        ).format(amount || 0)
    }

    const formatDate = (date) => {
        if (!date) {
            return '—'
        }

        return new Date(date).toLocaleDateString(
            'en-KE',
            {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
            }
        )
    }

    const totalBorrowed = loans.reduce(
        (total, loan) => {
            return total + Number(loan.amount || 0)
        },
        0
    )

    const totalOutstanding = loans.reduce(
        (total, loan) => {
            return total + Number(
                loan.outstanding_balance || 0
            )
        },
        0
    )

    const activeLoans = loans.filter(
        (loan) => loan.status === 'active'
    ).length

    const getStatusClass = (status) => {
        return `loan-status loan-status-${status}`
    }

    const getStatusLabel = (status) => {
        const labels = {
            pending: 'Pending',
            active: 'Active',
            completed: 'Completed',
            rejected: 'Rejected',
        }

        return labels[status] || status
    }

    if (loading) {
        return (
            <div className="member-loans-page">

                <div className="member-loans-header">
                    <div>
                        <span className="member-loans-label">
                            LOANS
                        </span>

                        <h1>
                            Your
                            <span>Loans.</span>
                        </h1>

                        <p>
                            Loading your loan records...
                        </p>
                    </div>
                </div>

            </div>
        )
    }

    if (error) {
        return (
            <div className="member-loans-page">

                <div className="member-loans-header">
                    <div>
                        <span className="member-loans-label">
                            LOANS
                        </span>

                        <h1>
                            Unable to Load
                            <span>Loans.</span>
                        </h1>

                        <p>
                            {error}
                        </p>
                    </div>
                </div>

            </div>
        )
    }

    return (
        <div className="member-loans-page">

            <div className="member-loans-header">

                <div>
                    <span className="member-loans-label">
                        LOANS
                    </span>

                    <h1>
                        Your
                        <span>Loans.</span>
                    </h1>

                    <p>
                        View your loans, repayments, and
                        outstanding balances.
                    </p>
                </div>

                <Link
                    to="/member/payments"
                    className="member-loans-action"
                >
                    <i className="bi bi-credit-card"></i>
                    Make a Repayment
                </Link>

            </div>

            <div className="member-loans-summary">

                <div className="loan-summary-card">

                    <div className="loan-summary-icon">
                        <i className="bi bi-cash-stack"></i>
                    </div>

                    <div>
                        <span>
                            TOTAL BORROWED
                        </span>

                        <h2>
                            {formatCurrency(totalBorrowed)}
                        </h2>

                        <p>
                            Total amount borrowed
                        </p>
                    </div>

                </div>

                <div className="loan-summary-card">

                    <div className="loan-summary-icon">
                        <i className="bi bi-wallet2"></i>
                    </div>

                    <div>
                        <span>
                            OUTSTANDING BALANCE
                        </span>

                        <h2>
                            {formatCurrency(totalOutstanding)}
                        </h2>

                        <p>
                            Amount remaining to repay
                        </p>
                    </div>

                </div>

                <div className="loan-summary-card">

                    <div className="loan-summary-icon">
                        <i className="bi bi-briefcase"></i>
                    </div>

                    <div>
                        <span>
                            ACTIVE LOANS
                        </span>

                        <h2>
                            {activeLoans}
                        </h2>

                        <p>
                            Currently active loans
                        </p>
                    </div>

                </div>

            </div>

            <div className="member-loans-panel">

                <div className="member-loans-panel-heading">

                    <div>
                        <span>
                            LOAN HISTORY
                        </span>

                        <h2>
                            Your Loans
                        </h2>
                    </div>

                    <span className="loans-count">
                        {loans.length}{' '}
                        {loans.length === 1
                            ? 'loan'
                            : 'loans'}
                    </span>

                </div>

                {loans.length === 0 ? (

                    <div className="loans-empty">

                        <div className="loans-empty-icon">
                            <i className="bi bi-cash-stack"></i>
                        </div>

                        <h3>
                            No Loans Yet
                        </h3>

                        <p>
                            Your loan records will appear here
                            once you have a loan with Gracious SHG.
                        </p>

                    </div>

                ) : (

                    <div className="loans-table-wrapper">

                        <table className="loans-table">

                            <thead>
                                <tr>
                                    <th>
                                        Loan
                                    </th>

                                    <th>
                                        Amount
                                    </th>

                                    <th>
                                        Repayment
                                    </th>

                                    <th>
                                        Outstanding
                                    </th>

                                    <th>
                                        Status
                                    </th>

                                    <th>
                                        Due Date
                                    </th>
                                </tr>
                            </thead>

                            <tbody>

                                {loans.map((loan) => (

                                    <tr key={loan.id}>

                                        <td>
                                            <strong>
                                                Loan #{loan.id}
                                            </strong>

                                            <span>
                                                Issued{' '}
                                                {formatDate(
                                                    loan.issued_at
                                                )}
                                            </span>
                                        </td>

                                        <td>
                                            {formatCurrency(
                                                loan.amount
                                            )}
                                        </td>

                                        <td>
                                            {formatCurrency(
                                                loan.repayment_amount
                                            )}
                                        </td>

                                        <td>
                                            <strong>
                                                {formatCurrency(
                                                    loan.outstanding_balance
                                                )}
                                            </strong>
                                        </td>

                                        <td>
                                            <span
                                                className={
                                                    getStatusClass(
                                                        loan.status
                                                    )
                                                }
                                            >
                                                {getStatusLabel(
                                                    loan.status
                                                )}
                                            </span>
                                        </td>

                                        <td>
                                            {formatDate(
                                                loan.due_date
                                            )}
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>
    )
}

export default MemberLoans;