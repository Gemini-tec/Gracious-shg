import { Link } from 'react-router-dom'
import './Savings.css'

function Savings() {
    return (
        <main className="savings-page">

            {/* Page Hero */}
            <section className="page-hero savings-hero">
                <div className="container">
                    <span className="section-label">
                        SAVINGS
                    </span>

                    <h1>
                        Save With Purpose,
                        <span>Build Your Future.</span>
                    </h1>

                    <p>
                        Develop a consistent saving culture and build
                        a stronger financial foundation together with
                        Gracious SHG.
                    </p>
                </div>
            </section>

            {/* Introduction */}
            <section className="savings-intro">
                <div className="container">
                    <div className="row align-items-center g-5">

                        <div className="col-lg-6">
                            <div className="savings-intro-content">

                                <span className="section-label">
                                    WHY SAVE?
                                </span>

                                <h2>
                                    Small Steps Can Lead
                                    <span>To Bigger Possibilities.</span>
                                </h2>

                                <p>
                                    Saving consistently can help you
                                    develop financial discipline and
                                    prepare for future needs and
                                    opportunities.
                                </p>

                                <p>
                                    Through Gracious SHG, members can
                                    participate in a structured saving
                                    culture while being part of a
                                    supportive community.
                                </p>

                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="savings-highlight">

                                <div className="savings-highlight-icon">
                                    <i className="bi bi-piggy-bank"></i>
                                </div>

                                <h3>
                                    Save Consistently
                                </h3>

                                <p>
                                    Build a habit that supports your
                                    financial goals over time.
                                </p>

                                <div className="savings-highlight-items">

                                    <div>
                                        <i className="bi bi-check-circle-fill"></i>
                                        <span>Build financial discipline</span>
                                    </div>

                                    <div>
                                        <i className="bi bi-check-circle-fill"></i>
                                        <span>Prepare for future needs</span>
                                    </div>

                                    <div>
                                        <i className="bi bi-check-circle-fill"></i>
                                        <span>Grow with the community</span>
                                    </div>

                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="savings-benefits">
                <div className="container">

                    <div className="savings-heading">
                        <span className="section-label">
                            BENEFITS OF SAVING
                        </span>

                        <h2>
                            Build A Stronger
                            <span>Financial Foundation.</span>
                        </h2>

                        <p>
                            Consistent saving can provide a foundation
                            for better financial planning and greater
                            opportunities.
                        </p>
                    </div>

                    <div className="row g-4">

                        <div className="col-md-4">
                            <div className="savings-card">

                                <div className="savings-card-icon">
                                    <i className="bi bi-calendar-check"></i>
                                </div>

                                <h3>Consistency</h3>

                                <p>
                                    Develop a regular saving habit and
                                    stay committed to your financial
                                    goals.
                                </p>

                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="savings-card">

                                <div className="savings-card-icon">
                                    <i className="bi bi-bullseye"></i>
                                </div>

                                <h3>Financial Goals</h3>

                                <p>
                                    Create a foundation that can help
                                    you plan for important personal
                                    and financial goals.
                                </p>

                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="savings-card">

                                <div className="savings-card-icon">
                                    <i className="bi bi-graph-up-arrow"></i>
                                </div>

                                <h3>Growth</h3>

                                <p>
                                    Strengthen your financial position
                                    through disciplined saving over
                                    time.
                                </p>

                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="savings-process">
                <div className="container">

                    <div className="savings-heading">
                        <span className="section-label">
                            HOW IT WORKS
                        </span>

                        <h2>
                            Start Saving
                            <span>Step by Step.</span>
                        </h2>
                    </div>

                    <div className="row g-4">

                        <div className="col-md-4">
                            <div className="process-card">
                                <span className="process-number">
                                    01
                                </span>

                                <h3>Become a Member</h3>

                                <p>
                                    Join Gracious SHG and become part
                                    of our growing community.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="process-card">
                                <span className="process-number">
                                    02
                                </span>

                                <h3>Make Your Savings</h3>

                                <p>
                                    Save according to the group's
                                    applicable saving structure.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="process-card">
                                <span className="process-number">
                                    03
                                </span>

                                <h3>Track Your Progress</h3>

                                <p>
                                    Members will be able to view their
                                    savings and transactions through
                                    the member portal.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="savings-cta">
                <div className="container">
                    <div className="savings-cta-content">

                        <h2>
                            Ready to Start
                            <span>Saving With Purpose?</span>
                        </h2>

                        <p>
                            Become a member and take the first step
                            toward building a stronger financial future.
                        </p>

                        <div className="savings-cta-actions">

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

export default Savings;