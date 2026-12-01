import { Link } from 'react-router-dom'

import './About.css'


function About() {
    return (
        <div>

            {/* Hero */}
            <section className="page-hero">

                <div className="container">

                    <div className="section-label">
                        ABOUT GRACIOUS SHG
                    </div>

                    <h1>
                        Building Better Lives,
                        <span>Step by Step.</span>
                    </h1>

                    <p>
                        Gracious Self Help Group is built around
                        saving, financial literacy, economic
                        empowerment, and the strength of community.
                    </p>

                </div>

            </section>


            {/* Story */}
            <section className="about-story">

                <div className="container">

                    <div className="row g-5 align-items-center">

                        <div className="col-lg-6">

                            <div className="about-story-content">

                                <div className="section-label">
                                    OUR STORY
                                </div>

                                <h2>
                                    Growing Together
                                    <span>With Purpose.</span>
                                </h2>

                                <p>
                                    Gracious Self Help Group was
                                    established on 18 April 2020
                                    with a commitment to bringing
                                    members together through
                                    collective saving and financial
                                    cooperation.
                                </p>

                                <p>
                                    The group was formally registered
                                    on 9 December 2021. Since then,
                                    Gracious SHG has continued to
                                    provide a supportive platform
                                    where members can save,
                                    access financial support,
                                    and work towards greater
                                    economic independence.
                                </p>

                            </div>

                        </div>


                        <div className="col-lg-6">

                            <div className="about-story-card">

                                <div className="story-icon">
                                    <i className="bi bi-people"></i>
                                </div>

                                <h3>
                                    Stronger Together
                                </h3>

                                <p>
                                    We believe that meaningful
                                    financial progress is built
                                    through discipline, cooperation,
                                    and consistent steps towards
                                    shared goals.
                                </p>

                                <div className="story-line"></div>

                                <span>
                                    GRACIOUS SELF HELP GROUP
                                </span>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* Purpose */}
            <section className="about-purpose">

                <div className="container">

                    <div className="purpose-heading">

                        <div className="section-label">
                            OUR PURPOSE
                        </div>

                        <h2>
                            Financial Knowledge
                            <span>Creates Opportunity.</span>
                        </h2>

                    </div>


                    <div className="row g-4">

                        <div className="col-md-6">

                            <div className="purpose-card">

                                <div className="purpose-icon">
                                    <i className="bi bi-eye"></i>
                                </div>

                                <h3>
                                    Our Vision
                                </h3>

                                <p>
                                    To promote financial literacy
                                    and economic empowerment by
                                    helping members develop healthy
                                    financial habits and create
                                    opportunities for a better future.
                                </p>

                            </div>

                        </div>


                        <div className="col-md-6">

                            <div className="purpose-card">

                                <div className="purpose-icon">
                                    <i className="bi bi-bullseye"></i>
                                </div>

                                <h3>
                                    Our Mission
                                </h3>

                                <p>
                                    To provide a supportive community
                                    where members can save, access
                                    appropriate financial support,
                                    learn about money, and steadily
                                    improve their economic wellbeing.
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* Values */}
            <section className="about-values">

                <div className="container">

                    <div className="values-heading">

                        <div className="section-label">
                            OUR VALUES
                        </div>

                        <h2>
                            What We
                            <span>Stand For.</span>
                        </h2>

                    </div>


                    <div className="row g-4">

                        <div className="col-md-4">

                            <div className="value-card">

                                <i className="bi bi-shield-check"></i>

                                <h3>
                                    Trust
                                </h3>

                                <p>
                                    We encourage transparency,
                                    accountability, and responsible
                                    financial practices.
                                </p>

                            </div>

                        </div>


                        <div className="col-md-4">

                            <div className="value-card">

                                <i className="bi bi-graph-up-arrow"></i>

                                <h3>
                                    Growth
                                </h3>

                                <p>
                                    We believe consistent small
                                    steps can create meaningful
                                    long-term financial progress.
                                </p>

                            </div>

                        </div>


                        <div className="col-md-4">

                            <div className="value-card">

                                <i className="bi bi-heart"></i>

                                <h3>
                                    Community
                                </h3>

                                <p>
                                    We support one another and grow
                                    stronger through cooperation
                                    and shared responsibility.
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* CTA */}
            <section className="about-cta">

                <div className="container">

                    <div className="about-cta-content">

                        <div className="section-label">
                            JOIN THE JOURNEY
                        </div>

                        <h2>
                            Take Your Next Step
                            <span>With Gracious SHG.</span>
                        </h2>

                        <p>
                            Whether you are looking to build your
                            savings, learn more about membership,
                            or become part of our community, we are
                            ready to grow with you.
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

            </section>

        </div>
    )
}

export default About;