import React from 'react'

const Profile = () => {
  return (
      <section id="portfolio" className="portfolio">
        <div className="container">
            <div className="section-header">
                <h2 className="section-title">My Portfolio</h2>
                <p className="section-subtitle">A showcase of my recent work</p>
            </div>
            <div className="portfolio-filters">
                <button className="filter-btn active" data-filter="all">All</button>
                <button className="filter-btn" data-filter="poster">Posters</button>
                <button className="filter-btn" data-filter="logo">Logos</button>
                <button className="filter-btn" data-filter="thumbnail">Thumbnails</button>
                <button className="filter-btn" data-filter="branding">Branding</button>
            </div>
            <div className="portfolio-grid">
                <div className="portfolio-item" data-category="poster">
                    <div className="portfolio-image">
                        <div className="placeholder-image poster-placeholder">
                            <span>Poster Design</span>
                        </div>
                        <div className="portfolio-overlay">
                            <h4>Event Poster</h4>
                            <p>Modern design for music festival</p>
                        </div>
                    </div>
                </div>
                <div className="portfolio-item" data-category="logo">
                    <div className="portfolio-image">
                        <div className="placeholder-image logo-placeholder">
                            <span>Logo Design</span>
                        </div>
                        <div className="portfolio-overlay">
                            <h4>Brand Logo</h4>
                            <p>Minimalist logo for tech startup</p>
                        </div>
                    </div>
                </div>
                <div className="portfolio-item" data-category="thumbnail">
                    <div className="portfolio-image">
                        <div className="placeholder-image thumbnail-placeholder">
                            <span>Thumbnail Design</span>
                        </div>
                        <div className="portfolio-overlay">
                            <h4>YouTube Thumbnail</h4>
                            <p>Engaging thumbnail for tech review</p>
                        </div>
                    </div>
                </div>
                <div className="portfolio-item" data-category="poster">
                    <div className="portfolio-image">
                        <div className="placeholder-image poster-placeholder">
                            <span>Poster Design</span>
                        </div>
                        <div className="portfolio-overlay">
                            <h4>Marketing Poster</h4>
                            <p>Bold design for product launch</p>
                        </div>
                    </div>
                </div>
                <div className="portfolio-item" data-category="branding">
                    <div className="portfolio-image">
                        <div className="placeholder-image branding-placeholder">
                            <span>Brand Identity</span>
                        </div>
                        <div className="portfolio-overlay">
                            <h4>Complete Branding</h4>
                            <p>Full identity package for restaurant</p>
                        </div>
                    </div>
                </div>
                <div className="portfolio-item" data-category="logo">
                    <div className="portfolio-image">
                        <div className="placeholder-image logo-placeholder">
                            <span>Logo Design</span>
                        </div>
                        <div className="portfolio-overlay">
                            <h4>Creative Logo</h4>
                            <p>Playful logo for creative agency</p>
                        </div>
                    </div>
                </div>
                <div className="portfolio-item" data-category="thumbnail">
                    <div className="portfolio-image">
                        <div className="placeholder-image thumbnail-placeholder">
                            <span>Thumbnail Design</span>
                        </div>
                        <div className="portfolio-overlay">
                            <h4>Gaming Thumbnail</h4>
                            <p>Dynamic thumbnail for gaming channel</p>
                        </div>
                    </div>
                </div>
                <div className="portfolio-item" data-category="poster">
                    <div className="portfolio-image">
                        <div className="placeholder-image poster-placeholder">
                            <span>Poster Design</span>
                        </div>
                        <div className="portfolio-overlay">
                            <h4>Concert Poster</h4>
                            <p>Vibrant design for live music event</p>
                        </div>
                    </div>
                </div>
                <div className="portfolio-item" data-category="branding">
                    <div className="portfolio-image">
                        <div className="placeholder-image branding-placeholder">
                            <span>Brand Identity</span>
                        </div>
                        <div className="portfolio-overlay">
                            <h4>E-commerce Branding</h4>
                            <p>Complete visual identity for online store</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Profile