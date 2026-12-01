import { Link } from 'react-router-dom'

import downloadsHero from '../assets/downloads-hero.jpg'

import './Downloads.css'


const documents = [
    {
        category: 'Membership',
        title: 'Membership Application Form',
        description:
            'Official application form for individuals who would like to become members of Gracious SHG.',
        file: '/documents/membership-application.pdf',
        type: 'PDF Document',
        icon: 'bi-person-plus',
    },
    {
        category: 'Membership',
        title: 'Membership Requirements',
        description:
            'Review the requirements and information needed when applying for membership.',
        file: '/documents/membership-requirements.pdf',
        type: 'PDF Document',
        icon: 'bi-clipboard-check',
    },
    {
        category: 'Loans',
        title: 'Loan Application Form',
        description:
            'Official form for members applying for financial support through the Gracious SHG loan process.',
        file: '/documents/loan-application.pdf',
        type: 'PDF Document',
        icon: 'bi-cash-stack',
    },
    {
        category: 'Loans',
        title: 'Guarantor Form',
        description:
            'Official guarantor form required as part of the applicable loan application process.',
        file: '/documents/guarantor-form.pdf',
        type: 'PDF Document',
        icon: 'bi-people',
    },
    {
        category: 'Guidelines',
        title: 'SHG Rules & Regulations',
        description:
            'Important rules and guidelines that help members understand the responsibilities of belonging to the group.',
        file: '/documents/shg-rules.pdf',
        type: 'PDF Document',
        icon: 'bi-shield-check',
    },
    {
        category: 'Guidelines',
        title: 'Savings Guidelines',
        description:
            'Guidance to help members understand and maintain a consistent savings culture.',
        file: '/documents/savings-guidelines.pdf',
        type: 'PDF Document',
        icon: 'bi-piggy-bank',
    },
]


function Downloads() {

    return (
        <main className="downloads-page">

            {/* =========================
                HERO
            ========================= */}

            <section
                className="downloads-hero"
                style={{
                    backgroundImage: `url(${downloadsHero})`,
                }}
            >

                <div className="downloads-hero-overlay"></div>


                <div className="container downloads-hero-container">

                    <div className="downloads-hero-content">

                        <span className="downloads-hero-label">
                            GRACIOUS SHG DOCUMENT CENTRE
                        </span>


                        <h1>
                            Resources You Need,

                            <span>
                                All in One Place.
                            </span>
                        </h1>


                        <p>
                            Access official Gracious SHG forms, requirements,
                            guidelines, and other useful documents for your
                            membership and financial journey.
                        </p>

                    </div>

                </div>

            </section>


            {/* =========================
                INTRODUCTION
            ========================= */}

            <section className="downloads-intro">

                <div className="container">

                    <div className="downloads-intro-content">

                        <span className="section-label">
                            DOCUMENTS & RESOURCES
                        </span>


                        <h2>
                            Everything You Need to

                            <span>
                                Get Started.
                            </span>
                        </h2>


                        <p>
                            We have made important Gracious SHG documents
                            easily accessible so that members and prospective
                            members can find the information they need.
                        </p>

                    </div>

                </div>

            </section>


            {/* =========================
                DOCUMENTS
            ========================= */}

            <section className="downloads-documents">

                <div className="container">

                    <div className="documents-grid">

                        {documents.map((document) => (

                            <article
                                className="document-card"
                                key={document.title}
                            >

                                <div className="document-card-top">

                                    <span className="document-category">
                                        {document.category}
                                    </span>


                                    <div className="document-icon">

                                        <i
                                            className={`bi ${document.icon}`}
                                        ></i>

                                    </div>

                                </div>


                                <div className="document-card-body">

                                    <h3>
                                        {document.title}
                                    </h3>


                                    <p>
                                        {document.description}
                                    </p>

                                </div>


                                <div className="document-card-footer">

                                    <span className="document-type">
                                        <i className="bi bi-file-earmark-pdf"></i>

                                        {document.type}
                                    </span>


                                    <a
                                        href={document.file}
                                        className="document-download"
                                        download
                                    >
                                        Download

                                        <i className="bi bi-arrow-down"></i>
                                    </a>

                                </div>

                            </article>

                        ))}

                    </div>

                </div>

            </section>


            {/* =========================
                HELP SECTION
            ========================= */}

            <section className="downloads-help">

                <div className="container">

                    <div className="downloads-help-card">

                        <div className="downloads-help-icon">

                            <i className="bi bi-question-circle"></i>

                        </div>


                        <div className="downloads-help-content">

                            <span>
                                NEED HELP?
                            </span>


                            <h2>
                                Not Sure Which Document You Need?
                            </h2>


                            <p>
                                If you need clarification about a form,
                                membership requirement, savings guideline,
                                or loan document, our team is here to help.
                            </p>

                        </div>


                        <Link
                            to="/contact"
                            className="downloads-help-button"
                        >
                            Contact Us

                            <i className="bi bi-arrow-right"></i>
                        </Link>

                    </div>

                </div>

            </section>


            {/* =========================
                CTA
            ========================= */}

            <section className="downloads-cta">

                <div className="container">

                    <div className="downloads-cta-content">

                        <span className="section-label">
                            READY TO TAKE THE NEXT STEP?
                        </span>


                        <h2>
                            Start Your Journey

                            <span>
                                With Gracious SHG.
                            </span>
                        </h2>


                        <p>
                            Explore membership and discover how you can
                            become part of a community built around savings,
                            cooperation, and financial growth.
                        </p>


                        <div className="downloads-cta-actions">

                            <Link
                                to="/membership"
                                className="downloads-cta-primary"
                            >
                                Become a Member

                                <i className="bi bi-arrow-right"></i>
                            </Link>


                            <Link
                                to="/about"
                                className="downloads-cta-secondary"
                            >
                                Learn About Us
                            </Link>

                        </div>

                    </div>

                </div>

            </section>

        </main>
    )
}


export default Downloads;