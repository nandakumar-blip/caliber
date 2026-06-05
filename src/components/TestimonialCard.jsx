// File: TestimonialCard.jsx
// Description: Reusable card component
// Function: TestimonialCard component definition
function TestimonialCard({ quote, name, role, company }) {
  // Render: component JSX structure
  return (
    <article className="testimonial-card">
      <p className="quote">“{quote}”</p>
      <div className="testimonial-author">
        <div className="avatar" />
        <div>
          <strong>{name}</strong>
          <span>{role}, {company}</span>
        </div>
      </div>
    </article>
  );
}

export default TestimonialCard;
