import React from 'react';
import { useParams, Link } from 'react-router-dom';
import './css/BlogPost.css';

// Import the subjects data
import { subjects } from './BlogPage';

const BlogPost = () => {
  const { id } = useParams();
  
  // Find the blog post from all subjects
  const blogPost = subjects.reduce((found, subject) => {
    if (found) return found;
    return subject.blogs.find(blog => blog.id === parseInt(id));
  }, null);

  if (!blogPost) {
    return (
      <div className="blog-post-error">
        <h2>Blog post not found</h2>
        <Link to="/blog" className="back-link">← Back to Blogs</Link>
      </div>
    );
  }

  return (
    <div className="blog-post-container">
      <Link to="/blog" className="back-link">← Back to Blogs</Link>
      
      <article className="blog-post">
        <header className="blog-post-header">
          <h1 className="blog-post-title">{blogPost.title}</h1>
          <div className="blog-post-meta">
            <span className="post-date">📅 {blogPost.date}</span>
            <span className="post-author">✍️ {blogPost.author}</span>
          </div>
        </header>

        <img 
          src={blogPost.image} 
          alt={blogPost.title} 
          className="blog-post-image"
        />

        <div className="blog-post-content">
          <p className="blog-post-excerpt">{blogPost.excerpt}</p>
          <div className="blog-post-text" dangerouslySetInnerHTML={{ __html: blogPost.content }} />
        </div>
      </article>
    </div>
  );
};

export default BlogPost;
