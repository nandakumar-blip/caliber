// File: About.jsx
// Description: About page content and company story sections
import SectionTitle from '../components/SectionTitle';
import CTASection from '../components/CTASection';
import aboutIllustration from '../assets/about-illustration.svg';

// Function: About component definition
function About() {
  // Render: component JSX structure
  return (
    <section className="section-block about-page">
      <div className="container">
        {/* Page Header */}
        {/* Page Header: About section title and subtitle */}
        <SectionTitle title="About EliteTalent" subtitle="A premier staffing partner for ambitious organizations" />

        {/* Hero / Illustration Section */}
        <div className="about-hero">
         
        </div>

        {/* Company Overview + Core Values Grid */}
        <div className="about-grid">
          <div>
            <h3>Company Overview</h3>
            <p>EliteTalent is a corporate staffing and recruitment agency that connects enterprise employers with highly skilled professionals across high-growth industries.</p>
            <p>We combine consultative recruiting, deep industry knowledge, and data-driven hiring strategies to deliver exceptional talent quickly and effectively.</p>
          </div>

          <div className="about-details">
            {/* Mission Block */}
            <div>
              <h4>Mission</h4>
              <p>Empower employers and candidates with streamlined hiring experiences, superior talent matches, and trusted career partnerships.</p>
            </div>

            {/* Vision Block */}
            <div>
              <h4>Vision</h4>
              <p>To be the most trusted global staffing partner for organizations seeking enterprise-level workforce excellence.</p>
            </div>

            {/* Core Values Block */}
            <div>
              <h4>Core Values</h4>
              <ul>
                <li>Integrity</li>
                <li>Collaboration</li>
                <li>Innovation</li>
                <li>Accountability</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Timeline Section */}
        <div className="timeline-section">
          <SectionTitle title="Company Timeline" subtitle="Milestones in our recruitment journey" />
          <div className="timeline-grid">
            <div className="timeline-item"><strong>2011</strong><span>Founded to serve growing enterprise staffing needs.</span></div>
            <div className="timeline-item"><strong>2016</strong><span>Expanded services with RPO and executive search offerings.</span></div>
            <div className="timeline-item"><strong>2020</strong><span>Launched digital candidate experience and analytics platform.</span></div>
            <div className="timeline-item"><strong>2024</strong><span>Reached 2,400 successful placements and nationwide coverage.</span></div>
          </div>
        </div>

        {/* Achievements and Certifications */}
        <div className="awards-panel">
          <h3>Achievements & Certifications</h3>
          <div className="award-list">
            <span>Top Staffing Agency 2025</span>
            <span>Women in Leadership Certification</span>
            <span>ISO 9001 Quality Management</span>
            <span>Diversity Hiring Excellence</span>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <CTASection
        title="Partner With A Trusted Recruitment Expert"
        description="Our team is ready to help your business source talent, scale teams, and execute hiring strategies with confidence."
        primary="Talk To Our Team"
        secondary="View Services"
      />
    </section>
  );
}

export default About;
