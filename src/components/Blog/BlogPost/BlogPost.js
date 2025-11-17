import React from "react";
import Carousel from "../Carousel/Carousel";
import "./BlogPost.css";

const BlogPost = ({ title, images, content, date }) => {
  return (
    <article className="blog-post">
      <header className="blog-post-header">
        <h2 className="blog-post-title">{title}</h2>
        {date && <span className="blog-post-date">{date}</span>}
      </header>

      <div className="blog-post-carousel">
        <Carousel images={images} />
      </div>

      <div className="blog-post-content">
        {content.split("\n").map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
};

export default BlogPost;
