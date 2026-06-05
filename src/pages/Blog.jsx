// File: Blog.jsx
// Description: Blog listing and resources page
import SectionTitle from '../components/SectionTitle';
import BlogCard from '../components/BlogCard';

const posts = [
  { title: 'The Future Of Staffing In 2026', category: 'Insights', date: 'May 28, 2026', excerpt: 'How enterprise employers are adapting to talent demand in a changing market.' },
  { title: 'Top Interview Tips For Career Growth', category: 'Career Guide', date: 'June 1, 2026', excerpt: 'Practical strategies to prepare for modern hiring conversations.' },
  { title: 'Why RPO Is a Strategic Advantage', category: 'Industry', date: 'June 3, 2026', excerpt: 'The benefits of outsourcing recruitment for large-scale hiring.' },
  { title: 'Building Inclusive Hiring Practices', category: 'Diversity', date: 'June 5, 2026', excerpt: 'Create a more diverse and effective workforce with inclusive hiring.' }
];

const sidebar = {
  recent: ['Winning a Talent War in 2026', 'How to Retain High-Value Employees', 'Navigating Hybrid Recruitment Models'],
  categories: ['Insights', 'Career Guide', 'Industry', 'Diversity'],
  popular: ['Accelerating Time-to-Hire', 'Executive Search Trends', 'Staffing During Market Shifts']
};

// Function: Blog component definition
function Blog() {
  // Render: component JSX structure
  return (
    <section className="section-block blog-page">
      <div className="container blog-layout">
        <div className="blog-main">
          <SectionTitle title="Blog & Resources" subtitle="Expert articles for hiring teams and candidates" />
          <div className="card-grid blog-grid">
            {posts.map((post) => (
              <BlogCard key={post.title} post={post} />
            ))}
          </div>
        </div>
        <aside className="blog-sidebar">
          <div className="sidebar-panel">
            <h4>Recent Posts</h4>
            <ul>{sidebar.recent.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="sidebar-panel">
            <h4>Categories</h4>
            <ul>{sidebar.categories.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="sidebar-panel">
            <h4>Popular Articles</h4>
            <ul>{sidebar.popular.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Blog;
