import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-section">
              <div className="footer-logo">
                <div className="logo-icon">𝓢</div>
                <div>
                  <h3>Solas</h3>
                  <p>Artisan Cakes</p>
                </div>
              </div>
              <p className="footer-desc">Handcrafted with love. Freshly baked delights delivered with elegance to your celebration.</p>
            </div>
            
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#shop">Shop Collection</a></li>
                <li><a href="#about">Our Story</a></li>
                <li><a href="#custom">Custom Orders</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h4>Support</h4>
              <ul>
                <li><a href="#shipping">Shipping Info</a></li>
                <li><a href="#returns">Returns</a></li>
                <li><a href="#faq">FAQ</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h4>Contact</h4>
              <p><a href="tel:+15551234567">+1 (555) 123-4567</a></p>
              <p><a href="mailto:info@solascakes.com">info@solascakes.com</a></p>
              <div className="social-links">
                <a href="#" title="Instagram">f</a>
                <a href="#" title="Facebook">in</a>
                <a href="#" title="Twitter">tw</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; 2024 Solas Artisan Cakes. All rights reserved. Crafted with passion.</p>
        </div>
      </div>
    </footer>
  )
}
