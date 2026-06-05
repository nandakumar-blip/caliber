// File: Candidates.jsx
// Description: Candidate services and career guidance page
import SectionTitle from '../components/SectionTitle';
import CTASection from '../components/CTASection';

// Function: Candidates component definition
function Candidates() {
  // Render: component JSX structure
  return (
    <section className="section-block candidates-page light-bg">
      <div className="container">
        <SectionTitle title="Candidate Services" subtitle="Support for job seekers at every career stage" />
        <div className="candidate-grid">
          <div className="candidate-card"><h3>Career Guidance</h3><p>Personalized advice for navigating career transitions and promotions.</p></div>
          <div className="candidate-card"><h3>Resume Support</h3><p>Resume reviews and optimization for better interview outcomes.</p></div>
          <div className="candidate-card"><h3>Interview Preparation</h3><p>Mock interviews and coaching to build confidence and clarity.</p></div>
          <div className="candidate-card"><h3>Candidate Benefits</h3><p>Access to premium roles, industry insights, and talent-focused job matching.</p></div>
        </div>
        <div className="candidate-actions">
          <a className="button button-secondary" href="/contact">Upload Resume</a>
          <a className="button button-primary" href="/jobs">Browse Jobs</a>
        </div>
      </div>
      <CTASection
        title="Advance Your Career With A Dedicated Recruitment Partner"
        description="Receive tailored job recommendations and career coaching designed for ambitious professionals." 
        primary="Apply Now"
        secondary="Speak With A Recruiter"
      />
    </section>
  );
}

export default Candidates;
