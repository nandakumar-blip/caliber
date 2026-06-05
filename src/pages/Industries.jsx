// File: Industries.jsx
// Description: Industries page highlighting verticals served
import SectionTitle from '../components/SectionTitle';
import IndustryCard from '../components/IndustryCard';
import CTASection from '../components/CTASection';

const industryRows = [
  { title: 'IT & Software', description: 'Engineering, cloud, data, and product talent.', icon: '💻' },
  { title: 'Healthcare', description: 'Clinical, administrative, and biotech staffing.', icon: '🩺' },
  { title: 'Banking & Finance', description: 'Accounting, risk, and corporate finance experts.', icon: '💼' },
  { title: 'Engineering', description: 'Design, systems, and infrastructure roles.', icon: '🧩' },
  { title: 'Manufacturing', description: 'Operations, production, and process improvement hires.', icon: '🏭' },
  { title: 'Logistics & Supply Chain', description: 'Freight, warehousing, and sourcing specialists.', icon: '🚚' },
  { title: 'Retail', description: 'Merchandising, store operations, and e-commerce staffing.', icon: '🛍️' },
  { title: 'Telecommunications', description: 'Network, support, and connectivity professionals.', icon: '📡' }
];

// Function: Industries component definition
function Industries() {
  // Render: component JSX structure
  return (
    <section className="section-block industries-page light-bg">
      <div className="container">
        {/* Page Header: Industries section title and subtitle */}
        <SectionTitle title="Industries Served" subtitle="Recruiting expertise across essential business sectors" />
        <div className="card-grid industries-grid">
          {industryRows.map((item) => (
            <IndustryCard key={item.title} {...item} />
          ))}
        </div>
      </div>
      <CTASection
        title="Trusted Hiring Across Industry Verticals"
        description="Our sector-focused recruiters deliver candidates who understand the business context and culture of your industry." 
        primary="Explore Our Services"
        secondary="Contact A Specialist"
      />
    </section>
  );
}

export default Industries;
