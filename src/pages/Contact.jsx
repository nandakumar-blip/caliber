// File: Contact.jsx
// Description: Contact page with contact info and form
import SectionTitle from '../components/SectionTitle';
import ContactForm from '../components/ContactForm';
import contactIllustration from '../assets/contact-illustration.svg';

// Function: Contact component definition
function Contact() {
  // Render: component JSX structure
  return (
    <section className="section-block contact-page light-bg">
      <div className="container contact-grid">
        <div className="contact-info">
          {/* Page Header: Contact page heading and subtitle */}
          <SectionTitle title="Contact Us" subtitle="Get in touch with our staffing specialists" />
          <div className="contact-cards">
            <div className="contact-card"><h4>Address</h4><p>123 Madison Avenue, New York, NY 10010</p></div>
            <div className="contact-card"><h4>Phone</h4><p>+1 (212) 555-0180</p></div>
            <div className="contact-card"><h4>Email</h4><p>connect@elitetalent.com</p></div>
          </div>
          <div className="social-links">
            <a href="#">LinkedIn</a>
            <a href="#">Twitter</a>
            <a href="#">Facebook</a>
          </div>
          <div className="map-image">
            <img src={contactIllustration} alt="Contact illustration" />
          </div>
        </div>
        <div className="contact-form-panel">
          <SectionTitle title="Send A Message" subtitle="We’ll respond within one business day" />
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

export default Contact;
