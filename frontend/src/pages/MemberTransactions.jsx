import { useEffect, useState } from 'react'

import { getTransactions } from '../services/api'

import './MemberTransactions.css'

function MemberTransactions() {
    const [transactions, setTransactions] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const loadTransactions = async () => {
            try {
                setError('')

                const data = await getTransactions()

                setTransactions(data)
            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }

        loadTransactions()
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

    const formatDateTime = (date) => {
        if (!date) {
            return '—'
        }

        return new Date(date).toLocaleString(
            'en-KE',
            {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
            }
        )
    }

    const getTypeIcon = (type) => {
        if (type === 'savings') {
            return 'bi-piggy-bank'
        }

        if (type === 'loan_repayment') {
            return 'bi-cash-stack'
        }

        if (type === 'loan') {
            return 'bi-wallet2'
        }

        if (type === 'membership') {
            return 'bi-person-check'
        }

        return 'bi-receipt'
    }

    const getStatusClass = (status) => {
        return `transaction-status transaction-status-${status}`
    }

    if (loading) {
        return (
            <div className="member-transactions-page">

                <div className="member-transactions-header">
                    <div>
                        <span className="member-transactions-label">
                            TRANSACTIONS
                        </span>

                        <h1>
                            Your
                            <span>Transactions.</span>
                        </h1>

                        <p>
                            Loading your transaction history...
                        </p>
                    </div>
                </div>

            </div>
        )
    }

    if (error) {
        return (
            <div className="member-transactions-page">

                <div className="member-transactions-header">
                    <div>
                        <span className="member-transactions-label">
                            TRANSACTIONS
                        </span>

                        <h1>
                            Unable to Load
                            <span>Transactions.</span>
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
        <div className="member-transactions-page">

            <div className="member-transactions-header">

                <div>
                    <span className="member-transactions-label">
                        TRANSACTIONS
                    </span>

                    <h1>
                        Your
                        <span>Transactions.</span>
                    </h1>

                    <p>
                        View your savings, loan, and other
                        financial transactions.
                    </p>
                </div>

            </div>

            <div className="transactions-summary">

                <div className="transaction-summary-card">

                    <div className="transaction-summary-icon">
                        <i className="bi bi-receipt"></i>
                    </div>

                    <div>
                        <span>
                            TOTAL TRANSACTIONS
                        </span>

                        <h2>
                            {transactions.length}
                        </h2>

                        <p>
                            Recorded transactions
                        </p>
                    </div>

                </div>

            </div>

            <div className="member-transactions-panel">

                <div className="member-transactions-panel-heading">

                    <div>
                        <span>
                            TRANSACTION HISTORY
                        </span>

                        <h2>
                            Recent Transactions
                        </h2>
                    </div>

                    <span className="transactions-count">
                        {transactions.length}{' '}
                        {transactions.length === 1
                            ? 'transaction'
                            : 'transactions'}
                    </span>

                </div>

                {transactions.length === 0 ? (

                    <div className="transactions-empty">

                        <div className="transactions-empty-icon">
                            <i className="bi bi-receipt"></i>
                        </div>

                        <h3>
                            No Transactions Yet
                        </h3>

                        <p>
                            Your financial transactions will
                            appear here once you make a payment,
                            savings contribution, or other
                            transaction.
                        </p>

                    </div>

                ) : (

                    <div className="transactions-table-wrapper">

                        <table className="transactions-table">

                            <thead>
                                <tr>
                                    <th>
                                        Transaction
                                    </th>

                                    <th>
                                        Type
                                    </th>

                                    <th>
                                        Amount
                                    </th>

                                    <th>
                                        Reference
                                    </th>

                                    <th>
                                        Status
                                    </th>

                                    <th>
                                        Date
                                    </th>
                                </tr>
                            </thead>

                            <tbody>

                                {transactions.map(
                                    (transaction) => (

                                        <tr
                                            key={
                                                transaction.id
                                            }
                                        >

                                            <td>

                                                <div className="transaction-name">

                                                    <div className="transaction-icon">
                                                        <i
                                                            className={
                                                                `bi ${getTypeIcon(
                                                                    transaction.transaction_type
                                                                )}`
                                                            }
                                                        ></i>
                                                    </div>

                                                    <div>
                                                        <strong>
                                                            {transaction.description ||
                                                                'Transaction'}
                                                        </strong>

                                                        <span>
                                                            #{transaction.id}
                                                        </span>
                                                    </div>

                                                </div>

                                            </td>

                                            <td>
                                                {transaction.transaction_type_display ||
                                                    transaction.transaction_type}
                                            </td>

                                            <td>
                                                <strong>
                                                    {formatCurrency(
                                                        transaction.amount
                                                    )}
                                                </strong>
                                            </td>

                                            <td>
                                                {transaction.reference ||
                                                    '—'}
                                            </td>

                                            <td>
                                                <span
                                                    className={
                                                        getStatusClass(
                                                            transaction.status
                                                        )
                                                    }
                                                >
                                                    {transaction.status_display ||
                                                        transaction.status}
                                                </span>
                                            </td>

                                            <td>
                                                <span className="transaction-date">
                                                    {formatDateTime(
                                                        transaction.created_at
                                                    )}
                                                </span>
                                            </td>

                                        </tr>

                                    )
                                )}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>
    )
}

export default MemberTransactions;