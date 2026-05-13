import React from "react";

const BlogPostCard = ({ image, date, comments, title, excerpt }) => {
  return (
    <div className="card h-100 border-0 shadow-sm overflow-hidden">
      <div
        className="blog-img"
        style={{
          backgroundImage: `url('${image}')`,
          height: "200px",
        }}
      ></div>
      <div className="card-body">
        <div className="d-flex justify-content-between mb-2">
          <small className="text-muted">
            <i className="fas fa-calendar-alt me-1"></i> {date}
          </small>
          <small className="text-muted">
            <i className="fas fa-comment me-1"></i> {comments} Comments
          </small>
        </div>
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{excerpt}</p>
        <a href="/" className="btn btn-link ps-0">
          Read More <i className="fas fa-arrow-right"></i>
        </a>
      </div>
    </div>
  );
};

export default BlogPostCard;