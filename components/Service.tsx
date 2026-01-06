import React from 'react'

const Service = () => {
  return (
      <section id="services" className="services">
        <div className="container">
            <div className="section-header">
                <h2 className="section-title">My Services</h2>
                <p className="section-subtitle">Comprehensive design solutions for your needs</p>
            </div>
            <div className="services-grid">
                <div className="service-card">
                    <div className="service-icon">🎨</div>
                    <h3 className="service-title">Poster Design</h3>
                    <p className="service-description">Eye-catching posters for events, promotions, and marketing campaigns that grab attention and communicate your message effectively.</p>
                    <ul className="service-features">
                        <li>Event Posters</li>
                        <li>Marketing Posters</li>
                        <li>Promotional Materials</li>
                    </ul>
                </div>
                <div className="service-card">
                    <div className="service-icon">✨</div>
                    <h3 className="service-title">Logo Design</h3>
                    <p className="service-description">Memorable logos that represent your brand identity and make a lasting impression on your audience.</p>
                    <ul className="service-features">
                        <li>Brand Identity</li>
                        <li>Logo Variations</li>
                        <li>Brand Guidelines</li>
                    </ul>
                </div>
                <div className="service-card">
                    <div className="service-icon">📺</div>
                    <h3 className="service-title">Thumbnail Design</h3>
                    <p className="service-description">Engaging YouTube thumbnails and social media graphics that boost click-through rates and engagement.</p>
                    <ul className="service-features">
                        <li>YouTube Thumbnails</li>
                        <li>Social Media Graphics</li>
                        <li>Video Covers</li>
                    </ul>
                </div>
                <div className="service-card">
                    <div className="service-icon">📱</div>
                    <h3 className="service-title">Social Media Design</h3>
                    <p className="service-description">Consistent, on-brand social media graphics that enhance your online presence and engage your followers.</p>
                    <ul className="service-features">
                        <li>Instagram Posts</li>
                        <li>Facebook Covers</li>
                        <li>Twitter Graphics</li>
                    </ul>
                </div>
                <div className="service-card">
                    <div className="service-icon">📄</div>
                    <h3 className="service-title">Brand Identity</h3>
                    <p className="service-description">Complete brand identity packages including color schemes, typography, and visual guidelines.</p>
                    <ul className="service-features">
                        <li>Color Palettes</li>
                        <li>Typography</li>
                        <li>Style Guides</li>
                    </ul>
                </div>
                <div className="service-card">
                    <div className="service-icon">🎯</div>
                    <h3 className="service-title">Print Design</h3>
                    <p className="service-description">Professional print materials including brochures, flyers, business cards, and more.</p>
                    <ul className="service-features">
                        <li>Business Cards</li>
                        <li>Brochures</li>
                        <li>Flyers</li>
                    </ul>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Service