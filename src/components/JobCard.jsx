// File: JobCard.jsx
// Description: Reusable card component
import { Link } from 'react-router-dom';

// Function: JobCard component definition
function JobCard({ job }) {
  // Render: component JSX structure
  return (
    <article className="job-card">
      <div className="job-meta">
        <span className="tag">{job.type}</span>
        <span>{job.experience}</span>
      </div>
      <h3>{job.title}</h3>
      <p className="job-company">{job.company} • {job.location}</p>
      <p className="job-description">{job.description}</p>
      <Link to={`/jobs/${job.id}`} className="button button-secondary">
        Apply Now
      </Link>
    </article>
  );
}

export default JobCard;
