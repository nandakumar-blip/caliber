// File: SuccessStoryCard.jsx
// Description: Reusable card component
// Function: SuccessStoryCard component definition
function SuccessStoryCard({ client, challenge, solution, result }) {
  // Render: component JSX structure
  return (
    <article className="success-card">
      <div className="success-metrics">
        <strong>{client}</strong>
        <span>{result}</span>
      </div>
      <h3>{challenge}</h3>
      <p>{solution}</p>
    </article>
  );
}

export default SuccessStoryCard;
