// File: Testimonials.jsx
// Description: Testimonials page with client and candidate reviews
import SectionTitle from '../components/SectionTitle';
import TestimonialCard from '../components/TestimonialCard';

const testimonials = [
  { quote: 'The team helped us fill critical leadership roles with top-tier professionals.', name: 'Reena Singh', role: 'VP Talent', company: 'Horizon Labs' },
  { quote: 'I found a role that aligned with my goals and was supported through every step.', name: 'Derek Cole', role: 'Project Manager', company: 'Apex Global' },
  { quote: 'Outstanding service, rapid turnaround, and a deep understanding of our industry.', name: 'Helena Cruz', role: 'Director of HR', company: 'NextWave' }
];

// Function: Testimonials component definition
function Testimonials() {
  // Render: component JSX structure
  return (
    <section className="section-block testimonials-page">
      <div className="container">
        <SectionTitle title="Testimonials" subtitle="What clients and candidates say about us" />
        <div className="carousel-grid">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
