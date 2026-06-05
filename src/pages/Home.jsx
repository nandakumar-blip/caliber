// File: Home.jsx
// Description: Homepage content sections and layout
import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import ServiceCard from '../components/ServiceCard';
import IndustryCard from '../components/IndustryCard';
import JobCard from '../components/JobCard';
import TestimonialCard from '../components/TestimonialCard';
import BlogCard from '../components/BlogCard';
import CTASection from '../components/CTASection';
import heroIllustration from '../assets/hero-illustration.svg';

const services = [
  { title: 'Permanent Staffing', description: 'Bring long-term professionals into your talent pool.', icon: '🏢' },
  { title: 'Contract Staffing', description: 'Flexible contract talent for growth initiatives.', icon: '🕒' },
  { title: 'Temporary Staffing', description: 'Rapid access to qualified short-term hires.', icon: '⚡' },
  { title: 'Executive Search', description: 'Senior leadership recruitment with precision.', icon: '🎯' },
  { title: 'RPO Services', description: 'Outsource recruitment for strategic results.', icon: '📈' }
];

const industries = [
  { title: 'Information Technology', description: 'Software, platforms, and digital transformation teams.', icon: '💻' },
  { title: 'Healthcare', description: 'Medical staffing for hospitals and life sciences.', icon: '🩺' },
  { title: 'Finance', description: 'Banking, fintech, and risk management professionals.', icon: '💼' },
  { title: 'Manufacturing', description: 'Production, operations, and supply chain experts.', icon: '🏭' },
  { title: 'Logistics', description: 'Transport, warehousing, and logistics specialists.', icon: '🚚' },
  { title: 'Engineering', description: 'Design, construction, and systems engineering talent.', icon: '🧩' }
];

const jobs = [
  { id: '1', title: 'Senior Software Engineer', company: 'NovaTech', location: 'New York, NY', experience: '5+ years', type: 'Full Time', description: 'Develop enterprise solutions for cloud and data systems.' },
  { id: '2', title: 'Healthcare Recruiter', company: 'MedRes', location: 'Chicago, IL', experience: '3+ years', type: 'Contract', description: 'Source nurses and medical staff for regional facilities.' },
  { id: '3', title: 'Financial Analyst', company: 'CapitalCore', location: 'Boston, MA', experience: '4+ years', type: 'Permanent', description: 'Support finance teams with forecasting and performance metrics.' }
];

const testimonials = [
  { quote: 'EliteTalent helped us hire critical developers in record time.', name: 'Mia Chen', role: 'HR Lead', company: 'Ardent Systems' },
  { quote: 'The support and guidance made my job search feel effortless.', name: 'Jason Meyer', role: 'Software Engineer', company: 'Lumina Tech' },
  { quote: 'Their industry knowledge is unmatched in the staffing sector.', name: 'Olivia Patel', role: 'Talent Acquisition Director', company: 'Veritec' }
];

const blogPosts = [
  { title: 'The Future Of Staffing In 2026', category: 'Insights', date: 'May 28, 2026', excerpt: 'How enterprise employers are adapting to talent demand in a changing market.' },
  { title: 'Top Interview Tips For Career Growth', category: 'Career Guide', date: 'June 1, 2026', excerpt: 'Practical strategies to prepare for modern hiring conversations.' },
  { title: 'Why RPO Is a Strategic Advantage', category: 'Industry', date: 'June 3, 2026', excerpt: 'The benefits of outsourcing recruitment for large-scale hiring.' }
];

// Function: Home component definition
function Home() {
  // Render: component JSX structure
  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Executive staffing solutions</span>
            <h1>Connecting Top Talent With Leading Employers</h1>
            <p>We deliver premium recruitment services for enterprises seeking quality hires, expedited hiring, and dedicated talent partnerships.</p>
            <div className="hero-actions">
              <Link to="/jobs" className="button button-primary">Find Jobs</Link>
              <Link to="/employers" className="button button-secondary">Hire Talent</Link>
            </div>
            <div className="hero-logos">
              <span>Trusted by teams at</span>
              <div className="brand-logos">
                <span>NovaTech</span>
                <span>MedRes</span>
                <span>CapitalCore</span>
                <span>LogiCore</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <img className="hero-image" src={heroIllustration} alt="Recruitment illustration" />
            <div className="hero-card">
              <span className="stat">98%</span>
              <p>Client satisfaction rate across staffing engagements.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block services-overview">
        <div className="container">
          <SectionTitle title="Staffing Services Built For Growth" subtitle="Flexible solutions for enterprise hiring needs" />
          <div className="card-grid services-grid">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-block industries-overview light-bg">
        <div className="container">
          <SectionTitle title="Industries Served" subtitle="Expert staffing across key sectors" />
          <div className="card-grid industries-grid">
            {industries.map((industry) => (
              <IndustryCard key={industry.title} {...industry} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-block value-section">
        <div className="container value-grid">
          <SectionTitle title="Why Choose Us" subtitle="A recruitment partner built for enterprise performance" />
          <div className="value-cards">
            <div className="value-card"><h3>Fast Hiring</h3><p>Accelerated talent delivery with rigorous screening.</p></div>
            <div className="value-card"><h3>Quality Candidates</h3><p>Highly qualified professionals matched to your needs.</p></div>
            <div className="value-card"><h3>Industry Expertise</h3><p>Deep vertical knowledge across critical business sectors.</p></div>
            <div className="value-card"><h3>Dedicated Recruiters</h3><p>Dedicated teams focus on every stage of hiring success.</p></div>
          </div>
        </div>
      </section>

      <section className="section-block featured-jobs light-bg">
        <div className="container">
          <SectionTitle title="Featured Jobs" subtitle="High-impact roles ready for the right candidate" />
          <div className="card-grid jobs-grid">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-block stats-section">
        <div className="container stats-grid">
          <div className="stat-card"><strong>2,400+</strong><span>Candidates Placed</span></div>
          <div className="stat-card"><strong>350+</strong><span>Active Clients</span></div>
          <div className="stat-card"><strong>120+</strong><span>Open Positions</span></div>
          <div className="stat-card"><strong>15</strong><span>Years of Experience</span></div>
        </div>
      </section>

      <section className="section-block testimonials-preview light-bg">
        <div className="container">
          <SectionTitle title="Client & Candidate Feedback" subtitle="Trusted recruitment partnerships" />
          <div className="carousel-grid">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-block blog-preview">
        <div className="container">
          <SectionTitle title="Latest Blog Posts" subtitle="Insights for hiring managers and job seekers" />
          <div className="card-grid blog-grid">
            {blogPosts.map((post) => (
              <BlogCard key={post.title} post={post} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Build Your Next High-Performing Team With EliteTalent"
        description="Submit your resume or request top talent today and let our experts guide you through every step of the hiring journey."
        primary="Submit Resume"
        secondary="Request Talent"
      />
    </>
  );
}

export default Home;
