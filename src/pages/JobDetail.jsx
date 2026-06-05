// File: JobDetail.jsx
// Description: Detail page for individual job listings
import { useParams } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';

const jobDetails = {
  '1': {
    title: 'Senior Software Engineer',
    company: 'NovaTech',
    location: 'New York, NY',
    experience: '5+ years',
    type: 'Full Time',
    overview: 'Lead development efforts for enterprise cloud applications with a focus on architecture and performance.',
    responsibilities: ['Design scalable systems', 'Collaborate with cross-functional teams', 'Mentor junior engineers'],
    requirements: ['Strong JavaScript and React experience', 'Cloud platform familiarity', 'Excellent communication skills'],
    benefits: ['Competitive salary', 'Healthcare coverage', 'Professional development budget']
  },
  '2': {
    title: 'Healthcare Recruiter',
    company: 'MedRes',
    location: 'Chicago, IL',
    experience: '3+ years',
    type: 'Contract',
    overview: 'Source and engage top healthcare professionals to support facility staffing initiatives.',
    responsibilities: ['Identify talent across healthcare specialties', 'Manage candidate pipelines', 'Coordinate interviews with hiring teams'],
    requirements: ['Recruiting experience in healthcare', 'Strong sourcing skills', 'Excellent relationship management'],
    benefits: ['Remote flexibility', 'Contract opportunities', 'Referral incentives']
  }
};

// Function: JobDetail component definition
function JobDetail() {
  const { id } = useParams();
  const job = jobDetails[id] || jobDetails['1'];

  // Render: component JSX structure
  return (
    <section className="section-block job-detail-page light-bg">
      <div className="container">
        <SectionTitle title={job.title} subtitle={`${job.company} • ${job.location}`} />
        <div className="job-detail-grid">
          <div className="job-detail-copy">
            <div className="job-badges">
              <span>{job.type}</span>
              <span>{job.experience}</span>
            </div>
            <p>{job.overview}</p>

            <div>
              <h4>Responsibilities</h4>
              <ul>
                {job.responsibilities.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>

            <div>
              <h4>Requirements</h4>
              <ul>
                {job.requirements.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>

            <div>
              <h4>Benefits</h4>
              <ul>
                {job.benefits.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>

          <aside className="job-cta-card">
            <h4>Apply for this role</h4>
            <p>Submit your application and resume to our team for fast review.</p>
            <button className="button button-primary">Apply Now</button>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default JobDetail;
