// File: BlogCard.jsx
// Description: Blog post preview card component
import { Link } from 'react-router-dom';

// Function: BlogCard component definition
function BlogCard({ post }) {
  // Render: component JSX structure
  return (
    <article className="blog-card">
      <div className="blog-image" />
      <div className="blog-copy">
        <span className="blog-category">{post.category}</span>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <div className="blog-footer">
          <span>{post.date}</span>
          <Link to="/blog" className="link-text">Read More</Link>
        </div>
      </div>
    </article>
  );
}

export default BlogCard;
