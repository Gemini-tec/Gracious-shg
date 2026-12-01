import { Link } from 'react-router-dom'
import './Membership.css'

function Membership() {
    return (
        <main className="membership-page">

            {/* Page Hero */}
            <section className="page-hero membership-hero">
                <div className="container">
                    <span className="section-label">
                        MEMBERSHIP
                    </span>

                    <h1>
                        Become Part of
                        <span>Gracious SHG.</span>
                    </h1>

                    <p>
                        Join a community built around unity, saving,
                        responsible financial support, and shared
                        growth.
                    </p>
                </div>
            </section>

            {/* Introduction */}
            <section className="membership-intro">
                <div className="container">
                    <div className="row align-items-center g-5">

                        <div className="col-lg-6">
                            <div className="membership-intro-content">

                                <span className="section-label">
                                    WHY BECOME A MEMBER?
                                </span>

                                <h2>
                                    More Than Membership,
                                    <span>A Shared Purpose.</span>
                                </h2>

                                <p>
                                    Membership at Gracious SHG gives
                                    you the opportunity to participate
                                    in a community focused on financial
                                    discipline, cooperation, and
                                    empowerment.
                                </p>

                                <p>
                                    As the platform grows, members will
                                    be able to manage their profile,
                                    savings, loans, payments, and
                                    transactions from one secure portal.
                                </p>

                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="membership-highlight">

                                <div className="membership-highlight-icon">
                                    <i className="bi bi-people-fill"></i>
                                </div>

                                <h3>
                                    Grow Together
                                </h3>

                                <p>
                                    Be part of a community where every
                                    member contributes toward a stronger
                                    collective financial future.
                                </p>

                                <div className="membership-highlight-line"></div>

                                <span>
                                    Unity • Discipline • Empowerment
                                </span>

                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="membership-benefits">
                <div className="container">

                    <div className="membership-heading">
                        <span className="section-label">
                            MEMBER BENEFITS
                        </span>

                        <h2>
                            What Membership
                            <span>Can Offer.</span>
                        </h2>

                        <p>
                            Membership provides access to the group's
                            financial services and digital member
                            experience.
                        </p>
                    </div>

                    <div className="row g-4">

                        <div className="col-md-6 col-lg-3">
                            <div className="membership-card">

                                <div className="membership-icon">
                                    <i className="bi bi-piggy-bank"></i>
                                </div>

                                <h3>Savings</h3>

                                <p>
                                    Participate in the group's saving
                                    culture and keep track of your
                                    financial progress.
                                </p>

                            </div>
                        </div>

                        <div className="col-md-6 col-lg-3">
                            <div className="membership-card">

                                <div className="membership-icon">
                                    <i className="bi bi-cash-stack"></i>
                                </div>

                                <h3>Loans</h3>

                                <p>
                                    Access applicable financial support
                                    and manage your loan information.
                                </p>

                            </div>
                        </div>

                        <div className="col-md-6 col-lg-3">
                            <div className="membership-card">

                                <div className="membership-icon">
                                    <i className="bi bi-receipt"></i>
                                </div>

                                <h3>Transactions</h3>

                                <p>
                                    View your financial transactions
                                    and payment history in one place.
                                </p>

                            </div>
                        </div>

                        <div className="col-md-6 col-lg-3">
                            <div className="membership-card">

                                <div className="membership-icon">
                                    <i className="bi bi-phone"></i>
                                </div>

                                <h3>Easy Payments</h3>

                                <p>
                                    Make supported payments conveniently
                                    through the digital member portal.
                                </p>

                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Member Journey */}
            <section className="membership-journey">
                <div className="container">

                    <div className="membership-heading">
                        <span className="section-label">
                            MEMBER JOURNEY
                        </span>

                        <h2>
                            Your Journey With
                            <span>Gracious SHG.</span>
                        </h2>
                    </div>

                    <div className="row g-4">

                        <div className="col-md-4">
                            <Link
                                to="/register"
                                className="journey-card"
                            >

                                <span className="journey-number">
                                    01
                                </span>

                                <div className="journey-icon">
                                    <i className="bi bi-person-plus"></i>
                                </div>

                                <h3>Join</h3>

                                <p>
                                    Complete the membership process
                                    and create your member account.
                                </p>

                            </Link>
                        </div>

                        <div className="col-md-4">
                            <div className="journey-card">

                                <span className="journey-number">
                                    02
                                </span>

                                <div className="journey-icon">
                                    <i className="bi bi-speedometer2"></i>
                                </div>

                                <h3>Manage</h3>

                                <p>
                                    Access your personal dashboard and
                                    manage your financial information.
                                </p>

                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="journey-card">

                                <span className="journey-number">
                                    03
                                </span>

                                <div className="journey-icon">
                                    <i className="bi bi-graph-up-arrow"></i>
                                </div>

                                <h3>Grow</h3>

                                <p>
                                    Save, manage your finances, and
                                    work toward your financial goals.
                                </p>

                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="membership-cta">
                <div className="container">
                    <div className="membership-cta-content">

                        <h2>
                            Ready to Become
                            <span>A Member?</span>
                        </h2>

                        <p>
                            Take the first step and become part of
                            the Gracious SHG community.
                        </p>

                        <div className="membership-cta-actions">

                            <Link
                                to="/login"
                                className="cta-primary"
                            >
                                Member Login
                                <i className="bi bi-box-arrow-in-right"></i>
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

export default Membership;