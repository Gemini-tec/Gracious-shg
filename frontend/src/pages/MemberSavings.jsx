import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import { getSavings } from '../services/api'

import './MemberSavings.css'

function MemberSavings() {
    const [savings, setSavings] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const loadSavings = async () => {
            try {
                setError('')

                const data = await getSavings()

                setSavings(data)
            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }

        loadSavings()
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

    const totalSavings = savings.reduce(
        (total, saving) => {
            return total + Number(saving.amount || 0)
        },
        0
    )

    if (loading) {
        return (
            <div className="member-savings-page">
                <div className="member-savings-header">
                    <div>
                        <span className="member-savings-label">
                            SAVINGS
                        </span>

                        <h1>
                            Your
                            <span>Savings.</span>
                        </h1>

                        <p>
                            Loading your savings records...
                        </p>
                    </div>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="member-savings-page">
                <div className="member-savings-header">
                    <div>
                        <span className="member-savings-label">
                            SAVINGS
                        </span>

                        <h1>
                            Unable to Load
                            <span>Savings.</span>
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
        <div className="member-savings-page">

            <div className="member-savings-header">

                <div>
                    <span className="member-savings-label">
                        SAVINGS
                    </span>

                    <h1>
                        Your
                        <span>Savings.</span>
                    </h1>

                    <p>
                        Track your savings and contributions
                        with Gracious SHG.
                    </p>
                </div>

                <Link
                    to="/member/payments"
                    className="member-savings-action"
                >
                    <i className="bi bi-plus-lg"></i>
                    Make a Contribution
                </Link>

            </div>

            <div className="member-savings-summary">

                <div className="savings-summary-card">

                    <div className="savings-summary-icon">
                        <i className="bi bi-piggy-bank"></i>
                    </div>

                    <div>
                        <span>
                            TOTAL SAVINGS
                        </span>

                        <h2>
                            {formatCurrency(totalSavings)}
                        </h2>

                        <p>
                            Your total savings contributions
                        </p>
                    </div>

                </div>

                <div className="savings-summary-card">

                    <div className="savings-summary-icon">
                        <i className="bi bi-wallet2"></i>
                    </div>

                    <div>
                        <span>
                            CONTRIBUTIONS
                        </span>

                        <h2>
                            {savings.length}
                        </h2>

                        <p>
                            Total savings contributions
                        </p>
                    </div>

                </div>

            </div>

            <div className="member-savings-panel">

                <div className="member-savings-panel-heading">

                    <div>
                        <span>
                            SAVINGS HISTORY
                        </span>

                        <h2>
                            Your Contributions
                        </h2>
                    </div>

                    <span className="savings-count">
                        {savings.length}{' '}
                        {savings.length === 1
                            ? 'record'
                            : 'records'}
                    </span>

                </div>

                {savings.length === 0 ? (

                    <div className="savings-empty">

                        <div className="savings-empty-icon">
                            <i className="bi bi-piggy-bank"></i>
                        </div>

                        <h3>
                            No Savings Yet
                        </h3>

                        <p>
                            Your savings contributions will
                            appear here once you make your
                            first contribution.
                        </p>

                        <Link
                            to="/member/payments"
                            className="member-savings-action"
                        >
                            Make Your First Contribution
                            <i className="bi bi-arrow-right"></i>
                        </Link>

                    </div>

                ) : (

                    <div className="savings-table-wrapper">

                        <table className="savings-table">

                            <thead>
                                <tr>
                                    <th>
                                        Date
                                    </th>

                                    <th>
                                        Description
                                    </th>

                                    <th>
                                        Reference
                                    </th>

                                    <th>
                                        Amount
                                    </th>
                                </tr>
                            </thead>

                            <tbody>

                                {savings.map((saving) => (

                                    <tr key={saving.id}>

                                        <td>
                                            {formatDate(
                                                saving.created_at
                                            )}
                                        </td>

                                        <td>
                                            {saving.description ||
                                                'Savings Contribution'}
                                        </td>

                                        <td>
                                            {saving.payment_reference ||
                                                '—'}
                                        </td>

                                        <td>
                                            <strong>
                                                {formatCurrency(
                                                    saving.amount
                                                )}
                                            </strong>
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

export default MemberSavings;