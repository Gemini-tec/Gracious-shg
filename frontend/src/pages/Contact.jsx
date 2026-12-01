import { Link } from 'react-router-dom'
import './Contact.css'

function Contact() {
    return (
        <main className="contact-page">

            {/* Page Hero */}
            <section className="page-hero">
                <div className="container">
                    <span className="section-label">
                        CONTACT GRACIOUS SHG
                    </span>

                    <h1>
                        We're Here to
                        <span>Help You.</span>
                    </h1>

                    <p>
                        Have a question, need assistance, or want to learn
                        more about Gracious SHG? Get in touch with us.
                    </p>
                </div>
            </section>

            {/* Contact Information */}
            <section className="contact-info">
                <div className="container">

                    <div className="row g-4">

                        <div className="col-md-4">
                            <div className="contact-card">
                                <div className="contact-icon">
                                    <i className="bi bi-telephone"></i>
                                </div>

                                <h3>Call Us</h3>

                                <p>
                                    Contact Gracious SHG for enquiries
                                    and member support.
                                </p>

                                <span>Phone support</span>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="contact-card">
                                <div className="contact-icon">
                                    <i className="bi bi-envelope"></i>
                                </div>

                                <h3>Email Us</h3>

                                <p>
                                    Send us your questions and enquiries
                                    and we'll get back to you.
                                </p>

                                <span>Email support</span>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="contact-card">
                                <div className="contact-icon">
                                    <i className="bi bi-geo-alt"></i>
                                </div>

                                <h3>Our Location</h3>

                                <p>
                                    Gracious SHG is based in Kenya and
                                    serves its growing member community.
                                </p>

                                <span>Kenya</span>
                            </div>
                        </div>

                    </div>

                </div>
            </section>

            {/* Contact Form */}
            <section className="contact-form-section">
                <div className="container">

                    <div className="row g-5 align-items-start">

                        <div className="col-lg-5">
                            <div className="contact-form-intro">

                                <span className="section-label">
                                    SEND US A MESSAGE
                                </span>

                                <h2>
                                    Let's Start a
                                    <span>Conversation.</span>
                                </h2>

                                <p>
                                    Whether you're interested in membership,
                                    savings, loans, or need assistance with
                                    your account, send us a message.
                                </p>

                                <div className="contact-support">
                                    <div className="support-icon">
                                        <i className="bi bi-person-check"></i>
                                    </div>

                                    <div>
                                        <h3>Member Support</h3>

                                        <p>
                                            Existing members can access their
                                            account through the member portal.
                                        </p>

                                        <Link to="/login">
                                            Go to Member Login
                                            <i className="bi bi-arrow-right"></i>
                                        </Link>
                                    </div>
                                </div>

                            </div>
                        </div>

                        <div className="col-lg-7">
                            <div className="contact-form-card">

                                <form>

                                    <div className="row g-4">

                                        <div className="col-md-6">
                                            <label htmlFor="name">
                                                Full Name
                                            </label>

                                            <input
                                                type="text"
                                                id="name"
                                                placeholder="Enter your name"
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label htmlFor="phone">
                                                Phone Number
                                            </label>

                                            <input
                                                type="tel"
                                                id="phone"
                                                placeholder="Enter your phone number"
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label htmlFor="email">
                                                Email Address
                                            </label>

                                            <input
                                                type="email"
                                                id="email"
                                                placeholder="Enter your email"
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label htmlFor="subject">
                                                Subject
                                            </label>

                                            <input
                                                type="text"
                                                id="subject"
                                                placeholder="What is your enquiry about?"
                                            />
                                        </div>

                                        <div className="col-12">
                                            <label htmlFor="message">
                                                Message
                                            </label>

                                            <textarea
                                                id="message"
                                                rows="6"
                                                placeholder="Write your message here..."
                                            ></textarea>
                                        </div>

                                        <div className="col-12">
                                            <button
                                                type="submit"
                                                className="contact-submit"
                                            >
                                                Send Message
                                                <i className="bi bi-arrow-right"></i>
                                            </button>
                                        </div>

                                    </div>

                                </form>

                            </div>
                        </div>

                    </div>

                </div>
            </section>

            {/* Bottom CTA */}
            <section className="contact-cta">
                <div className="container">

                    <div className="contact-cta-content">

                        <span className="section-label">
                            READY TO JOIN?
                        </span>

                        <h2>
                            Become Part of
                            <span>Gracious SHG.</span>
                        </h2>

                        <p>
                            Join a growing community focused on savings,
                            financial support, and collective growth.
                        </p>

                        <div className="contact-cta-actions">
                            <Link
                                to="/membership"
                                className="cta-primary"
                            >
                                Become a Member
                                <i className="bi bi-arrow-right"></i>
                            </Link>

                            <Link
                                to="/login"
                                className="cta-secondary"
                            >
                                Member Login
                            </Link>
                        </div>

                    </div>

                </div>
            </section>

        </main>
    )
}

export default Contact;