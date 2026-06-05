// File: Jobs.jsx
// Description: Jobs listing page with search filters
import { useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import JobCard from '../components/JobCard';

const jobData = [
  { id: '1', title: 'Senior Software Engineer', company: 'NovaTech', location: 'New York, NY', experience: '5+ years', type: 'Full Time', description: 'Develop enterprise solutions for cloud and data systems.' },
  { id: '2', title: 'Healthcare Recruiter', company: 'MedRes', location: 'Chicago, IL', experience: '3+ years', type: 'Contract', description: 'Source nurses and medical staff for regional facilities.' },
  { id: '3', title: 'Financial Analyst', company: 'CapitalCore', location: 'Boston, MA', experience: '4+ years', type: 'Permanent', description: 'Support finance teams with forecasting and performance metrics.' },
  { id: '4', title: 'Supply Chain Manager', company: 'LogiCore', location: 'Atlanta, GA', experience: '6+ years', type: 'Full Time', description: 'Coordinate logistics operations and supplier relationships.' }
];

// Function: Jobs component definition
function Jobs() {
  const [filters, setFilters] = useState({ keyword: '', location: '', industry: '', level: '' });
  const filtered = jobData.filter((job) => {
    // Render: component JSX structure
    return (
      job.title.toLowerCase().includes(filters.keyword.toLowerCase()) &&
      job.location.toLowerCase().includes(filters.location.toLowerCase()) &&
      (filters.industry ? job.company.toLowerCase().includes(filters.industry.toLowerCase()) : true) &&
      (filters.level ? job.experience.toLowerCase().includes(filters.level.toLowerCase()) : true)
    );
  });

  // Render: component JSX structure
  return (
    <section className="section-block jobs-page">
      <div className="container">
        {/* Page Header: Jobs page title and filter section */}
        <SectionTitle title="Jobs & Careers" subtitle="Find your next opportunity or team member" />
        <div className="jobs-filters">
          <label>
            Keyword Search
            <input type="text" placeholder="Job title or skill" value={filters.keyword} onChange={(e) => setFilters({ ...filters, keyword: e.target.value })} />
          </label>
          <label>
            Location
            <input type="text" placeholder="City, state" value={filters.location} onChange={(e) => setFilters({ ...filters, location: e.target.value })} />
          </label>
          <label>
            Industry
            <select value={filters.industry} onChange={(e) => setFilters({ ...filters, industry: e.target.value })}>
              <option value="">All Industries</option>
              <option value="NovaTech">Information Technology</option>
              <option value="MedRes">Healthcare</option>
              <option value="CapitalCore">Finance</option>
              <option value="LogiCore">Logistics</option>
            </select>
          </label>
          <label>
            Experience Level
            <select value={filters.level} onChange={(e) => setFilters({ ...filters, level: e.target.value })}>
              <option value="">All Levels</option>
              <option value="3+">Entry & Mid</option>
              <option value="5+">Senior</option>
              <option value="6+">Executive</option>
            </select>
          </label>
        </div>
        <div className="card-grid jobs-grid">
          {filtered.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
          {filtered.length === 0 && <p>No matching roles found. Try adjusting your filters.</p>}
        </div>
      </div>
    </section>
  );
}

export default Jobs;
