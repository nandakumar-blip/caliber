// File: Services.jsx
// Description: Services page listing staffing solutions
import SectionTitle from '../components/SectionTitle';
import ServiceCard from '../components/ServiceCard';
import CTASection from '../components/CTASection';
import servicesIllustration from '../assets/services-illustration.svg';

const serviceItems = [
  { title: 'Permanent Staffing', description: 'Full-time talent solutions for long-term organizational needs.', icon: '🏢' },
  { title: 'Contract Staffing', description: 'Short-term and project-based staffing for flexible execution.', icon: '📆' },
  { title: 'Temporary Staffing', description: 'Rapid temporary hires for seasonal and urgent demands.', icon: '⚡' },
  { title: 'Executive Search', description: 'C-suite and senior leadership sourcing with premium candidate care.', icon: '🎯' },
  { title: 'RPO Services', description: 'Complete recruitment outsourcing for enterprise scale.', icon: '📈' },
  { title: 'Workforce Solutions', description: 'Managed staffing plans tailored to workforce strategy.', icon: '🤝' }
];

// Function: Services component definition
function Services() {
  // Render: component JSX structure
  return (
    <section className="section-block services-page">
      <div className="container">
        {/* Page Header: Services section title and subtitle */}
        <SectionTitle title="Comprehensive Recruitment Services" subtitle="Tailored staffing solutions for modern employers" />
        <div className="services-visual">
          <img src={servicesIllustration} alt="Illustration of staffing services" />
        </div>
        <div className="card-grid services-grid">
          {serviceItems.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
      <CTASection
        title="Choose The Staffing Service That Fits Your Team"
        description="From volume hiring to executive search, our consultants guide your hiring process with high-touch service." 
        primary="Start A Staffing Project"
        secondary="Request A Consultation"
      />
    </section>
  );
}

export default Services;
