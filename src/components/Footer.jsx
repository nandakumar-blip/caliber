// File: Footer.jsx
// Description: Site footer component
import { Link } from 'react-router-dom';

// Function: Footer component definition
function Footer() {
  // Render: component JSX structure
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h4>EliteTalent</h4>
          <p>Modern staffing solutions designed to connect enterprise employers with exceptional talent.</p>
        </div>
        <div>
          <h5>Services</h5>
          <ul>
            <li><Link to="/services">Permanent Staffing</Link></li>
            <li><Link to="/services">Contract Staffing</Link></li>
            <li><Link to="/services">Executive Search</Link></li>
            <li><Link to="/services">RPO Services</Link></li>
          </ul>
        </div>
        <div>
          <h5>Company</h5>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/testimonials">Testimonials</Link></li>
            <li><Link to="/success-stories">Success Stories</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h5>Contact</h5>
          <p>123 Madison Avenue, New York, NY</p>
          <p>+1 (212) 555-0180</p>
          <p>connect@elitetalent.com</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 EliteTalent Staffing. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
