// File: CTASection.jsx
// Description: Call-to-action section component
// Function: CTASection component definition
function CTASection({ title, description, primary, secondary }) {
  // Render: component JSX structure
  return (
    <section className="cta-section">
      <div className="container cta-inner">
        <div>
          <span className="eyebrow">Ready to accelerate your hiring?</span>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <div className="cta-actions">
          <a href="/jobs" className="button button-secondary">{primary}</a>
          <a href="/contact" className="button button-primary">{secondary}</a>
        </div>
      </div>
    </section>
  );
}

export default CTASection;
