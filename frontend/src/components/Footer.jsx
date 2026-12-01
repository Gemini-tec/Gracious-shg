import { Link } from 'react-router-dom'
import logo from '../assets/gracious-logo.png'
import './Footer.css'

function Footer() {
    return (
        <footer className="footer">
            <div className="container">

                <div className="row g-5">

                    <div className="col-lg-4">
                        <div className="footer-brand">
                            <Link to="/">
                                <img
                                    src={logo}
                                    alt="Gracious SHG Logo"
                                />
                                <span>Gracious SHG</span>
                            </Link>

                            <p>
                                Building stronger financial futures
                                through unity, savings, and economic
                                empowerment.
                            </p>
                        </div>
                    </div>

                    <div className="col-6 col-lg-2">
                        <div className="footer-column">
                            <h3>Quick Links</h3>

                            <Link to="/">Home</Link>
                            <Link to="/about">About</Link>
                            <Link to="/membership">Membership</Link>
                            <Link to="/contact">Contact</Link>
                        </div>
                    </div>

                    <div className="col-6 col-lg-2">
                        <div className="footer-column">
                            <h3>Services</h3>

                            <Link to="/savings">Savings</Link>
                            <Link to="/loans">Loans</Link>
                            <Link to="/membership">Membership</Link>
                        </div>
                    </div>

                    <div className="col-lg-4">
                        <div className="footer-column footer-contact">
                            <h3>Get In Touch</h3>

                            <p>
                                <i className="bi bi-telephone"></i>
                                <span>Contact Gracious SHG</span>
                            </p>

                            <p>
                                <i className="bi bi-envelope"></i>
                                <span>Email us for enquiries</span>
                            </p>

                            <p>
                                <i className="bi bi-geo-alt"></i>
                                <span>Kenya</span>
                            </p>
                        </div>
                    </div>

                </div>

                <div className="footer-bottom">
                    <p>
                        © {new Date().getFullYear()} Gracious SHG.
                        All rights reserved.
                    </p>

                    <div className="footer-socials">
                        <a href="#" aria-label="Facebook">
                            <i className="bi bi-facebook"></i>
                        </a>

                        <a href="#" aria-label="Instagram">
                            <i className="bi bi-instagram"></i>
                        </a>

                        <a href="#" aria-label="WhatsApp">
                            <i className="bi bi-whatsapp"></i>
                        </a>
                    </div>
                </div>

            </div>
        </footer>
    )
}

export default Footer;