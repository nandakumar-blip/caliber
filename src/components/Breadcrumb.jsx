// File: Breadcrumb.jsx
// Description: Breadcrumb navigation component
import { Link } from 'react-router-dom';

// Function: Breadcrumb component definition
function Breadcrumb({ paths }) {
  // Render: component JSX structure
  return (
    <div className="breadcrumb">
      <div className="container breadcrumb-inner">
        {paths.map((item, index) => (
          <span key={item.path || item.label}>
            {item.path ? <Link to={item.path}>{item.label}</Link> : item.label}
            {index < paths.length - 1 && <span className="separator">/</span>}
          </span>
        ))}
      </div>
    </div>
  );
}

export default Breadcrumb;
