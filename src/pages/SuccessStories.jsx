// File: SuccessStories.jsx
// Description: Success stories and case study page
import SectionTitle from '../components/SectionTitle';
import SuccessStoryCard from '../components/SuccessStoryCard';

const successStories = [
  { client: 'TechBridge', challenge: 'Shortage of senior cloud engineers', solution: 'Deployed targeted sourcing and vetting in 6 weeks.', result: '45% faster hire rate' },
  { client: 'CarePlus Health', challenge: 'High turnover in nursing staff', solution: 'Implemented retention-focused recruitment and culture fit assessments.', result: '30% improvement in retention' },
  { client: 'FinanceWorks', challenge: 'Need for compliance and risk specialists', solution: 'Delivered specialized candidates with regulatory expertise.', result: '100% role fulfillment' }
];

// Function: SuccessStories component definition
function SuccessStories() {
  // Render: component JSX structure
  return (
    <section className="section-block success-page light-bg">
      <div className="container">
        <SectionTitle title="Success Stories" subtitle="Case studies of recruitment impact" />
        <div className="card-grid success-grid">
          {successStories.map((story) => (
            <SuccessStoryCard key={story.client} {...story} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default SuccessStories;
