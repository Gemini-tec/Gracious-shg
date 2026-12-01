import { Link } from 'react-router-dom'
import './Loans.css'

function Loans() {
    return (
        <main className="loans-page">

            {/* Page Hero */}
            <section className="page-hero loans-hero">
                <div className="container">
                    <span className="section-label">
                        LOANS
                    </span>

                    <h1>
                        Financial Support,
                        <span>When You Need It.</span>
                    </h1>

                    <p>
                        Access responsible financial support designed
                        to help members meet their needs and work
                        toward their goals.
                    </p>
                </div>
            </section>

            {/* Introduction */}
            <section className="loans-intro">
                <div className="container">
                    <div className="row align-items-center g-5">

                        <div className="col-lg-6">
                            <div className="loans-intro-content">

                                <span className="section-label">
                                    RESPONSIBLE BORROWING
                                </span>

                                <h2>
                                    Access Support,
                                    <span>Plan Responsibly.</span>
                                </h2>

                                <p>
                                    Gracious SHG provides members with
                                    access to financial support while
                                    encouraging responsible borrowing
                                    and repayment.
                                </p>

                                <p>
                                    Members can manage their loans and
                                    repayments through the member portal,
                                    making it easier to keep track of
                                    their financial obligations.
                                </p>

                                <Link
                                    to="/membership"
                                    className="section-btn"
                                >
                                    Become a Member
                                    <i className="bi bi-arrow-right"></i>
                                </Link>

                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="loan-highlight">

                                <div className="loan-highlight-icon">
                                    <i className="bi bi-cash-stack"></i>
                                </div>

                                <h3>
                                    Borrow With Purpose
                                </h3>

                                <p>
                                    Responsible borrowing starts with
                                    understanding your needs, planning
                                    repayment, and staying committed
                                    to your financial responsibilities.
                                </p>

                                <div className="loan-highlight-list">

                                    <div>
                                        <i className="bi bi-check-circle-fill"></i>
                                        <span>Plan before borrowing</span>
                                    </div>

                                    <div>
                                        <i className="bi bi-check-circle-fill"></i>
                                        <span>Understand your repayment</span>
                                    </div>

                                    <div>
                                        <i className="bi bi-check-circle-fill"></i>
                                        <span>Keep track of your balance</span>
                                    </div>

                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Loan Process */}
            <section className="loan-process">
                <div className="container">

                    <div className="loans-heading">
                        <span className="section-label">
                            LOAN PROCESS
                        </span>

                        <h2>
                            From Application
                            <span>To Repayment.</span>
                        </h2>

                        <p>
                            The member portal will provide a clear
                            way for members to follow their loan
                            journey.
                        </p>
                    </div>

                    <div className="row g-4">

                        <div className="col-md-6 col-lg-3">
                            <div className="loan-step">

                                <span className="loan-step-number">
                                    01
                                </span>

                                <div className="loan-step-icon">
                                    <i className="bi bi-person-check"></i>
                                </div>

                                <h3>Membership</h3>

                                <p>
                                    Become an eligible Gracious SHG
                                    member.
                                </p>

                            </div>
                        </div>

                        <div className="col-md-6 col-lg-3">
                            <div className="loan-step">

                                <span className="loan-step-number">
                                    02
                                </span>

                                <div className="loan-step-icon">
                                    <i className="bi bi-file-earmark-text"></i>
                                </div>

                                <h3>Application</h3>

                                <p>
                                    Submit a loan request through the
                                    applicable process.
                                </p>

                            </div>
                        </div>

                        <div className="col-md-6 col-lg-3">
                            <div className="loan-step">

                                <span className="loan-step-number">
                                    03
                                </span>

                                <div className="loan-step-icon">
                                    <i className="bi bi-check2-circle"></i>
                                </div>

                                <h3>Review</h3>

                                <p>
                                    The application is reviewed
                                    according to the group's rules.
                                </p>

                            </div>
                        </div>

                        <div className="col-md-6 col-lg-3">
                            <div className="loan-step">

                                <span className="loan-step-number">
                                    04
                                </span>

                                <div className="loan-step-icon">
                                    <i className="bi bi-arrow-repeat"></i>
                                </div>

                                <h3>Repayment</h3>

                                <p>
                                    Keep track of your loan and make
                                    repayments as required.
                                </p>

                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="loan-features">
                <div className="container">

                    <div className="loans-heading">
                        <span className="section-label">
                            MEMBER BENEFITS
                        </span>

                        <h2>
                            Manage Your Loan
                            <span>With Confidence.</span>
                        </h2>
                    </div>

                    <div className="row g-4">

                        <div className="col-md-4">
                            <div className="loan-feature-card">

                                <div className="loan-feature-icon">
                                    <i className="bi bi-speedometer2"></i>
                                </div>

                                <h3>Track Your Balance</h3>

                                <p>
                                    View your outstanding loan balance
                                    and repayment information through
                                    your member dashboard.
                                </p>

                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="loan-feature-card">

                                <div className="loan-feature-icon">
                                    <i className="bi bi-phone"></i>
                                </div>

                                <h3>Easy Repayment</h3>

                                <p>
                                    Make loan repayments conveniently
                                    through the payment options
                                    available to members.
                                </p>

                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="loan-feature-card">

                                <div className="loan-feature-icon">
                                    <i className="bi bi-clock-history"></i>
                                </div>

                                <h3>Transaction History</h3>

                                <p>
                                    Keep a record of your repayments and
                                    other financial transactions in one
                                    place.
                                </p>

                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="loans-cta">
                <div className="container">
                    <div className="loans-cta-content">

                        <h2>
                            Need Financial
                            <span>Support?</span>
                        </h2>

                        <p>
                            Join Gracious SHG and become part of a
                            community working toward stronger financial
                            futures.
                        </p>

                        <div className="loans-cta-actions">

                            <Link
                                to="/membership"
                                className="cta-primary"
                            >
                                Become a Member
                                <i className="bi bi-arrow-right"></i>
                            </Link>

                            <Link
                                to="/contact"
                                className="cta-secondary"
                            >
                                Contact Us
                            </Link>

                        </div>

                    </div>
                </div>
            </section>

        </main>
    )
}

export default Loans;