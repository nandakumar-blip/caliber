// File: Loader.jsx
// Description: Loader component displayed during page interactions
// Function: Loader component definition
function Loader() {
  // Render: component JSX structure
  return (
    <div className="page-loader">
      <div className="loader-ring" />
      <span>Loading</span>
    </div>
  );
}

export default Loader;
