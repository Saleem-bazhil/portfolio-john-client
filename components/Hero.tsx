import React from 'react'

const Hero = () => {
  return (
   <section id="home" className="hero">
        <div className="container">
            <div className="hero-content">
                <h1 className="hero-title">
                    <span className="gradient-text">Creative Design</span><br/>
                    That Speaks Your Brand
                </h1>
                <p className="hero-subtitle">Transforming ideas into stunning visual experiences through poster design, logos, thumbnails, and more.</p>
                <div className="hero-buttons">
                    <a href="#portfolio" className="btn btn-primary">View My Work</a>
                    <a href="#contact" className="btn btn-secondary">Get In Touch</a>
                </div>
            </div>
            <div className="hero-image">
                <div className="floating-shapes">
                    <div className="shape shape-1"></div>
                    <div className="shape shape-2"></div>
                    <div className="shape shape-3"></div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Hero