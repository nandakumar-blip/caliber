// File: IndustryCard.jsx
// Description: Reusable card component
// Function: IndustryCard component definition
function IndustryCard({ title, description, icon }) {
  // Render: component JSX structure
  return (
    <article className="industry-card">
      <div className="industry-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}

export default IndustryCard;
