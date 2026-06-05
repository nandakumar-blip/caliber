// File: ServiceCard.jsx
// Description: Reusable card component
// Function: ServiceCard component definition
function ServiceCard({ title, description, icon }) {
  // Render: component JSX structure
  return (
    <article className="service-card">
      <div className="service-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}

export default ServiceCard;
