// File: SectionTitle.jsx
// Description: Section heading component with title and subtitle
// Function: SectionTitle component definition
function SectionTitle({ title, subtitle }) {
  // Render: component JSX structure
  return (
    <div className="section-title">
      {subtitle && <span className="section-subtitle">{subtitle}</span>}
      <h2>{title}</h2>
    </div>
  );
}

export default SectionTitle;
