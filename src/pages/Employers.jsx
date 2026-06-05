// File: Employers.jsx
// Description: Employer-focused staffing solutions page
import SectionTitle from '../components/SectionTitle';
import ContactForm from '../components/ContactForm';

// Function: Employers component definition
function Employers() {
  // Render: component JSX structure
  return (
    <section className="section-block employers-page">
      <div className="container">
        <SectionTitle title="Staffing Solutions For Employers" subtitle="Scale your workforce with experienced recruitment support" />
        <div className="employer-grid">
          <div>
            <h3>Staffing Solutions</h3>
            <p>We provide end-to-end hiring services across permanent, contract, and executive search engagements.</p>
          </div>
          <div>
            <h3>Hiring Process</h3>
            <ul>
              <li>Discovery and workforce planning</li>
              <li>Targeted sourcing and screening</li>
              <li>Interview coordination and selection</li>
              <li>Offer support and onboarding guidance</li>
            </ul>
          </div>
          <div>
            <h3>Why Partner With Us</h3>
            <p>Benefit from our deep industry knowledge, responsive delivery, and commitment to long-term hiring success.</p>
          </div>
          <div>
            <h3>Industries Supported</h3>
            <p>IT, healthcare, finance, manufacturing, logistics, engineering, telecom, retail, and more.</p>
          </div>
        </div>
      </div>
      <div className="container form-panel light-bg">
        <SectionTitle title="Request Talent" subtitle="Tell us about your hiring requirements" />
        <ContactForm />
      </div>
    </section>
  );
}

export default Employers;
