import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import slideOne from '../assets/hero-slide-1.jpg'
import slideTwo from '../assets/hero-slide-2.jpg'
import slideThree from '../assets/hero-slide-3.jpg'

import './Home.css'


const slides = [
    {
        image: slideOne,
        label: 'WELCOME TO GRACIOUS SHG',
        title: 'Building Better Lives,',
        highlight: 'Step by Step.',
        text: 'Building stronger financial futures through unity, savings, and economic empowerment.',
        primary: 'Become a Member',
        primaryLink: '/membership',
        secondary: 'Discover Gracious',
        secondaryLink: '/about',
    },
    {
        image: slideTwo,
        label: 'SAVE WITH PURPOSE',
        title: 'Save Today.',
        highlight: 'Grow Tomorrow.',
        text: 'Build a consistent saving culture and create a stronger financial future for yourself and your family.',
        primary: 'Explore Savings',
        primaryLink: '/savings',
        secondary: 'Join Gracious',
        secondaryLink: '/membership',
    },
    {
        image: slideThree,
        label: 'STRONGER TOGETHER',
        title: 'Together We Can',
        highlight: 'Do More.',
        text: 'Through unity, cooperation, and shared responsibility, we create opportunities for every member to thrive.',
        primary: 'Join Gracious',
        primaryLink: '/membership',
        secondary: 'Learn More',
        secondaryLink: '/about',
    },
]


function Home() {

    const [currentSlide, setCurrentSlide] = useState(0)


    useEffect(() => {

        const interval = setInterval(() => {

            setCurrentSlide(
                (prev) => (prev + 1) % slides.length
            )

        }, 6000)


        return () => clearInterval(interval)

    }, [])


    const nextSlide = () => {

        setCurrentSlide(
            (prev) => (prev + 1) % slides.length
        )

    }


    const previousSlide = () => {

        setCurrentSlide(
            (prev) => (prev - 1 + slides.length) % slides.length
        )

    }


    const slide = slides[currentSlide]


    return (
        <main className="home-page">

            {/* =========================
                HERO
            ========================= */}

            <section
                className="hero"
                style={{
                    backgroundImage: `url(${slide.image})`,
                }}
            >

                <div className="hero-overlay"></div>


                <div className="container hero-container">

                    <div
                        className="hero-content"
                        key={currentSlide}
                    >

                        <span className="hero-label">
                            {slide.label}
                        </span>


                        <h1>
                            {slide.title}

                            <span>
                                {slide.highlight}
                            </span>
                        </h1>


                        <p>
                            {slide.text}
                        </p>


                        <div className="hero-actions">

                            <Link
                                to={slide.primaryLink}
                                className="hero-primary-btn"
                            >
                                {slide.primary}
                            </Link>


                            <Link
                                to={slide.secondaryLink}
                                className="hero-secondary-btn"
                            >
                                {slide.secondary}
                            </Link>

                        </div>

                    </div>

                </div>


                <button
                    type="button"
                    className="hero-control hero-control-prev"
                    onClick={previousSlide}
                    aria-label="Previous slide"
                >
                    &#10094;
                </button>


                <button
                    type="button"
                    className="hero-control hero-control-next"
                    onClick={nextSlide}
                    aria-label="Next slide"
                >
                    &#10095;
                </button>


                <div className="hero-indicators">

                    {slides.map((_, index) => (

                        <button
                            type="button"
                            key={index}
                            className={
                                `hero-indicator ${
                                    index === currentSlide
                                        ? 'active'
                                        : ''
                                }`
                            }
                            onClick={() => setCurrentSlide(index)}
                            aria-label={`Go to slide ${index + 1}`}
                        />

                    ))}

                </div>

            </section>


            {/* =========================
                HOME STATISTICS
            ========================= */}

            <section className="home-stats">

                <div className="container">

                    <div className="row g-4">

                        <div className="col-6 col-lg-3">

                            <div className="stat-card">

                                <div className="stat-icon">
                                    <i className="bi bi-people"></i>
                                </div>

                                <h3>
                                    Our Members
                                </h3>

                                <p>
                                    A growing community
                                </p>

                            </div>

                        </div>


                        <div className="col-6 col-lg-3">

                            <div className="stat-card">

                                <div className="stat-icon">
                                    <i className="bi bi-piggy-bank"></i>
                                </div>

                                <h3>
                                    Savings
                                </h3>

                                <p>
                                    Save with purpose
                                </p>

                            </div>

                        </div>


                        <div className="col-6 col-lg-3">

                            <div className="stat-card">

                                <div className="stat-icon">
                                    <i className="bi bi-cash-stack"></i>
                                </div>

                                <h3>
                                    Loans
                                </h3>

                                <p>
                                    Financial support for members
                                </p>

                            </div>

                        </div>


                        <div className="col-6 col-lg-3">

                            <div className="stat-card">

                                <div className="stat-icon">
                                    <i className="bi bi-people-fill"></i>
                                </div>

                                <h3>
                                    Community
                                </h3>

                                <p>
                                    Growing together
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* =========================
                ABOUT
            ========================= */}

            <section className="home-about">

                <div className="container">

                    <div className="row align-items-center g-5">

                        <div className="col-lg-6">

                            <div className="about-content">

                                <span className="section-label">
                                    ABOUT GRACIOUS SHG
                                </span>


                                <h2>
                                    Growing Together,

                                    <span>
                                        Building a Better Future.
                                    </span>
                                </h2>


                                <p>
                                    Gracious Self Help Group brings people together
                                    through savings, responsible borrowing, and
                                    collective financial empowerment.
                                </p>


                                <p>
                                    We believe that when members work together,
                                    save consistently, and support one another,
                                    stronger financial opportunities become possible.
                                </p>


                                <Link
                                    to="/about"
                                    className="section-btn"
                                >
                                    Learn More About Us

                                    <i className="bi bi-arrow-right"></i>
                                </Link>

                            </div>

                        </div>


                        <div className="col-lg-6">

                            <div className="about-highlight">

                                <div className="about-decoration"></div>


                                <div className="about-card">

                                    <div className="about-card-icon">
                                        <i className="bi bi-people-fill"></i>
                                    </div>


                                    <h3>
                                        Stronger Together
                                    </h3>


                                    <p>
                                        Building financial strength through
                                        unity, discipline, and shared purpose.
                                    </p>

                                </div>


                                <div className="about-card about-card-small">

                                    <div className="about-card-icon">
                                        <i className="bi bi-graph-up-arrow"></i>
                                    </div>


                                    <h3>
                                        Grow With Purpose
                                    </h3>


                                    <p>
                                        Save, plan, and create opportunities
                                        for a better tomorrow.
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* =========================
                SERVICES
            ========================= */}

            <section className="home-services">

                <div className="container">

                    <div className="services-heading">

                        <span className="section-label">
                            OUR SERVICES
                        </span>


                        <h2>
                            Financial Solutions,

                            <span>
                                Built Around You.
                            </span>
                        </h2>


                        <p>
                            Gracious SHG provides practical financial services
                            designed to help members save, access support, and
                            grow together.
                        </p>

                    </div>


                    <div className="row g-4">

                        <div className="col-md-6 col-lg-4">

                            <div className="service-card">

                                <div className="service-icon">
                                    <i className="bi bi-piggy-bank"></i>
                                </div>


                                <h3>
                                    Savings
                                </h3>


                                <p>
                                    Develop a consistent saving culture and
                                    build a stronger financial foundation.
                                </p>


                                <Link
                                    to="/savings"
                                    className="service-link"
                                >
                                    Explore Savings

                                    <i className="bi bi-arrow-right"></i>
                                </Link>

                            </div>

                        </div>


                        <div className="col-md-6 col-lg-4">

                            <div className="service-card service-card-featured">

                                <div className="service-icon">
                                    <i className="bi bi-cash-stack"></i>
                                </div>


                                <h3>
                                    Loans
                                </h3>


                                <p>
                                    Access responsible financial support designed
                                    to help members meet their needs and goals.
                                </p>


                                <Link
                                    to="/loans"
                                    className="service-link"
                                >
                                    Explore Loans

                                    <i className="bi bi-arrow-right"></i>
                                </Link>

                            </div>

                        </div>


                        <div className="col-md-6 col-lg-4">

                            <div className="service-card">

                                <div className="service-icon">
                                    <i className="bi bi-people"></i>
                                </div>


                                <h3>
                                    Membership
                                </h3>


                                <p>
                                    Become part of a community built on unity,
                                    cooperation, and shared financial growth.
                                </p>


                                <Link
                                    to="/membership"
                                    className="service-link"
                                >
                                    Become a Member

                                    <i className="bi bi-arrow-right"></i>
                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* =========================
                WHY GRACIOUS
            ========================= */}

            <section className="home-why">

                <div className="container">

                    <div className="row align-items-center g-5">

                        <div className="col-lg-5">

                            <div className="why-heading">

                                <span className="section-label">
                                    WHY GRACIOUS
                                </span>


                                <h2>
                                    Growing Together,

                                    <span>
                                        With Purpose.
                                    </span>
                                </h2>


                                <p>
                                    Gracious SHG is built around cooperation,
                                    financial discipline, and the belief that
                                    members can achieve more when they work
                                    together.
                                </p>

                            </div>

                        </div>


                        <div className="col-lg-7">

                            <div className="row g-4">

                                <div className="col-md-6">

                                    <div className="why-card">

                                        <div className="why-icon">
                                            <i className="bi bi-shield-check"></i>
                                        </div>


                                        <h3>
                                            Trust & Responsibility
                                        </h3>


                                        <p>
                                            We encourage responsible financial
                                            decisions and a culture of accountability
                                            among members.
                                        </p>

                                    </div>

                                </div>


                                <div className="col-md-6">

                                    <div className="why-card">

                                        <div className="why-icon">
                                            <i className="bi bi-bar-chart-line"></i>
                                        </div>


                                        <h3>
                                            Financial Growth
                                        </h3>


                                        <p>
                                            Build better financial habits through
                                            consistent saving and responsible
                                            borrowing.
                                        </p>

                                    </div>

                                </div>


                                <div className="col-md-6">

                                    <div className="why-card">

                                        <div className="why-icon">
                                            <i className="bi bi-person-check"></i>
                                        </div>


                                        <h3>
                                            Member Focused
                                        </h3>


                                        <p>
                                            Our services are designed around the
                                            needs and financial goals of our members.
                                        </p>

                                    </div>

                                </div>


                                <div className="col-md-6">

                                    <div className="why-card">

                                        <div className="why-icon">
                                            <i className="bi bi-diagram-3"></i>
                                        </div>


                                        <h3>
                                            Stronger Together
                                        </h3>


                                        <p>
                                            Cooperation and shared purpose help us
                                            create opportunities for sustainable
                                            growth.
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* =========================
                CTA
            ========================= */}

            <section className="home-cta">

                <div className="container">

                    <div className="cta-content">

                        <span className="section-label">
                            JOIN GRACIOUS SHG
                        </span>


                        <h2>
                            Your Financial Journey

                            <span>
                                Starts With a Step.
                            </span>
                        </h2>


                        <p>
                            Become part of a growing community where members
                            save with purpose, access financial support, and
                            grow together.
                        </p>


                        <div className="cta-actions">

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


export default Home;