import React from 'react'

const Contact = () => {
    return (
        <section id="contact" className="contact">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Get In Touch</h2>
                    <p className="section-subtitle">Let's bring your vision to life</p>
                </div>
                <div className="contact-content">
                    <div className="contact-info">
                        <h3>Let's Work Together</h3>
                        <p>Have a project in mind? I'd love to hear about it. Send me a message and let's create something amazing together.</p>
                        <div className="contact-details">
                            <div className="contact-item">
                                <div className="contact-icon">📧</div>
                                <div>
                                    <h4>Email</h4>
                                    <p>hello@designstudio.com</p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <div className="contact-icon">📱</div>
                                <div>
                                    <h4>Phone</h4>
                                    <p>+1 (555) 123-4567</p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <div className="contact-icon">📍</div>
                                <div>
                                    <h4>Location</h4>
                                    <p>Available Worldwide</p>
                                </div>
                            </div>
                        </div>
                        <div className="social-links">
                            <a href="#" className="social-link">Instagram</a>
                            <a href="#" className="social-link">Behance</a>
                            <a href="#" className="social-link">Dribbble</a>
                            <a href="#" className="social-link">LinkedIn</a>
                        </div>
                    </div>
                    <form className="contact-form">
                        <div className="form-group">
                            <input type="text" id="name" name="name" placeholder="Your Name" required />
                        </div>
                        <div className="form-group">
                            <input type="email" id="email" name="email" placeholder="Your Email" required />
                        </div>
                        <div className="form-group">
                            <input type="text" id="subject" name="subject" placeholder="Subject" required />
                        </div>
                        <div className="form-group">
                            <textarea
                                id="message"
                                name="message"
                                rows={5}
                                placeholder="Your Message"
                                required
                            ></textarea>

                        </div>
                        <button type="submit" className="btn btn-primary">Send Message</button>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default Contact