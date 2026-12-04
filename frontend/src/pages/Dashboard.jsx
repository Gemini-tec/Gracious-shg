import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import {
    getDashboard,
    getTransactions,
} from '../services/api'

import './Dashboard.css'

function Dashboard() {
    const [dashboard, setDashboard] = useState(null)
    const [transactions, setTransactions] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                setError('')

                const [
                    dashboardData,
                    transactionData,
                ] = await Promise.all([
                    getDashboard(),
                    getTransactions(),
                ])

                setDashboard(dashboardData)
                setTransactions(transactionData)
            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }

        loadDashboard()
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

    if (loading) {
        return (
            <div className="dashboard-page">
                <div className="dashboard-header">
                    <div>
                        <span className="dashboard-label">
                            MEMBER DASHBOARD
                        </span>

                        <h1>
                            Loading
                            <span>...</span>
                        </h1>

                        <p>
                            Loading your Gracious SHG account.
                        </p>
                    </div>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="dashboard-page">
                <div className="dashboard-header">
                    <div>
                        <span className="dashboard-label">
                            MEMBER DASHBOARD
                        </span>

                        <h1>
                            Unable to Load
                            <span>Dashboard.</span>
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
        <div className="dashboard-page">

            <div className="dashboard-header">

                <div>
                    <span className="dashboard-label">
                        MEMBER DASHBOARD
                    </span>

                    <h1>
                        Welcome Back,{' '}
                        <span>
                            {dashboard?.full_name || 'Member'}.
                        </span>
                    </h1>

                    <p>
                        Here's an overview of your Gracious SHG account.
                    </p>
                </div>

                <div className="dashboard-status">

                    <i className="bi bi-check-circle-fill"></i>

                    <div>
                        <strong>
                            Membership Status
                        </strong>

                        <span>
                            {dashboard?.status === 'active'
                                ? 'Active Member'
                                : dashboard?.status || 'Member'}
                        </span>
                    </div>

                </div>

            </div>

            <div className="dashboard-summary">

                <div className="dashboard-card">

                    <div className="dashboard-card-top">

                        <div className="dashboard-card-icon">
                            <i className="bi bi-piggy-bank"></i>
                        </div>

                        <span>
                            SAVINGS
                        </span>

                    </div>

                    <h2>
                        {formatCurrency(
                            dashboard?.total_savings
                        )}
                    </h2>

                    <p>
                        Total savings
                    </p>

                    <Link to="/member/savings">
                        View Savings
                        <i className="bi bi-arrow-right"></i>
                    </Link>

                </div>

                <div className="dashboard-card">

                    <div className="dashboard-card-top">

                        <div className="dashboard-card-icon">
                            <i className="bi bi-cash-stack"></i>
                        </div>

                        <span>
                            LOANS
                        </span>

                    </div>

                    <h2>
                        {dashboard?.total_loans || 0}
                    </h2>

                    <p>
                        Total loans
                    </p>

                    <Link to="/member/loans">
                        View Loans
                        <i className="bi bi-arrow-right"></i>
                    </Link>

                </div>

                <div className="dashboard-card">

                    <div className="dashboard-card-top">

                        <div className="dashboard-card-icon">
                            <i className="bi bi-wallet2"></i>
                        </div>

                        <span>
                            OUTSTANDING
                        </span>

                    </div>

                    <h2>
                        {formatCurrency(
                            dashboard?.outstanding_balance
                        )}
                    </h2>

                    <p>
                        Outstanding balance
                    </p>

                    <Link to="/member/loans">
                        View Balance
                        <i className="bi bi-arrow-right"></i>
                    </Link>

                </div>

                <div className="dashboard-card">

                    <div className="dashboard-card-top">

                        <div className="dashboard-card-icon">
                            <i className="bi bi-receipt"></i>
                        </div>

                        <span>
                            TRANSACTIONS
                        </span>

                    </div>

                    <h2>
                        {transactions.length}
                    </h2>

                    <p>
                        Recent transactions
                    </p>

                    <Link to="/member/transactions">
                        View Transactions
                        <i className="bi bi-arrow-right"></i>
                    </Link>

                </div>

            </div>

            <div className="row g-4 dashboard-main">

                <div className="col-lg-5">

                    <div className="dashboard-panel">

                        <div className="dashboard-panel-heading">

                            <div>
                                <span>
                                    MEMBER PROFILE
                                </span>

                                <h2>
                                    Your Information
                                </h2>
                            </div>

                            <Link to="/member/profile">
                                <i className="bi bi-pencil"></i>
                            </Link>

                        </div>

                        <div className="member-profile">

                            <div className="member-avatar">
                                <i className="bi bi-person"></i>
                            </div>

                            <div>
                                <h3>
                                    {dashboard?.full_name || 'Member'}
                                </h3>

                                <p>
                                    Membership Number:{' '}
                                    {dashboard?.membership_number || '—'}
                                </p>
                            </div>

                        </div>

                        <div className="member-details">

                            <div>
                                <span>
                                    Phone Number
                                </span>

                                <strong>
                                    {dashboard?.phone_number || '—'}
                                </strong>
                            </div>

                            <div>
                                <span>
                                    Email Address
                                </span>

                                <strong>
                                    —
                                </strong>
                            </div>

                            <div>
                                <span>
                                    Member Since
                                </span>

                                <strong>
                                    {formatDate(
                                        dashboard?.joined_at
                                    )}
                                </strong>
                            </div>

                        </div>

                    </div>

                </div>

                <div className="col-lg-7">

                    <div className="dashboard-panel">

                        <div className="dashboard-panel-heading">

                            <div>
                                <span>
                                    QUICK ACTIONS
                                </span>

                                <h2>
                                    What would you like to do?
                                </h2>
                            </div>

                        </div>

                        <div className="quick-actions">

                            <Link
                                to="/member/payments"
                                className="quick-action"
                            >

                                <div className="quick-action-icon">
                                    <i className="bi bi-phone"></i>
                                </div>

                                <div>
                                    <h3>
                                        Make a Payment
                                    </h3>

                                    <p>
                                        Pay savings, loan repayment,
                                        or membership fees.
                                    </p>
                                </div>

                                <i className="bi bi-arrow-right"></i>

                            </Link>

                            <Link
                                to="/member/savings"
                                className="quick-action"
                            >

                                <div className="quick-action-icon">
                                    <i className="bi bi-piggy-bank"></i>
                                </div>

                                <div>
                                    <h3>
                                        View Savings
                                    </h3>

                                    <p>
                                        Track your savings and contributions.
                                    </p>
                                </div>

                                <i className="bi bi-arrow-right"></i>

                            </Link>

                            <Link
                                to="/member/loans"
                                className="quick-action"
                            >

                                <div className="quick-action-icon">
                                    <i className="bi bi-cash-stack"></i>
                                </div>

                                <div>
                                    <h3>
                                        View Loans
                                    </h3>

                                    <p>
                                        Check your loans and repayment status.
                                    </p>
                                </div>

                                <i className="bi bi-arrow-right"></i>

                            </Link>

                        </div>

                    </div>

                </div>

            </div>

            <div className="dashboard-panel dashboard-transactions">

                <div className="dashboard-panel-heading">

                    <div>
                        <span>
                            ACCOUNT ACTIVITY
                        </span>

                        <h2>
                            Recent Transactions
                        </h2>
                    </div>

                    <Link to="/member/transactions">
                        View All
                        <i className="bi bi-arrow-right"></i>
                    </Link>

                </div>

                {transactions.length === 0 ? (

                    <div className="empty-transactions">

                        <div className="empty-icon">
                            <i className="bi bi-receipt"></i>
                        </div>

                        <h3>
                            No Transactions Yet
                        </h3>

                        <p>
                            Your recent savings, loan repayments,
                            and other payments will appear here.
                        </p>

                        <Link
                            to="/member/payments"
                            className="dashboard-action"
                        >
                            Make a Payment
                            <i className="bi bi-arrow-right"></i>
                        </Link>

                    </div>

                ) : (

                    <div className="recent-transactions">

                        {transactions
                            .slice(0, 5)
                            .map((transaction) => (

                                <div
                                    key={transaction.id}
                                    className="recent-transaction"
                                >

                                    <div>
                                        <strong>
                                            {transaction.transaction_type_display}
                                        </strong>

                                        <span>
                                            {transaction.reference}
                                        </span>
                                    </div>

                                    <div>
                                        <strong>
                                            {formatCurrency(
                                                transaction.amount
                                            )}
                                        </strong>

                                        <span>
                                            {formatDate(
                                                transaction.created_at
                                            )}
                                        </span>
                                    </div>

                                </div>

                            ))}

                    </div>

                )}

            </div>

        </div>
    )
}

export default Dashboard