import React from 'react'

const About = () => {
  return (
        <section id="about" className="about">
        <div className="container">
            <div className="section-header">
                <h2 className="section-title">About Me</h2>
                <p className="section-subtitle">Passionate designer crafting visual stories</p>
            </div>
            <div className="about-content">
                <div className="about-text">
                    <p>I'm a freelance designer specializing in creating compelling visual designs that help brands stand out. With a keen eye for detail and a passion for creativity, I transform concepts into eye-catching designs that resonate with audiences.</p>
                    <p>My expertise spans across multiple design disciplines, ensuring your brand gets consistent, high-quality visuals across all touchpoints.</p>
                    <div className="stats">
                        <div className="stat-item">
                            <div className="stat-number">200+</div>
                            <div className="stat-label">Projects Completed</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">150+</div>
                            <div className="stat-label">Happy Clients</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">5+</div>
                            <div className="stat-label">Years Experience</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default About