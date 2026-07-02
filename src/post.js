import React from "react";

function Post() {
  return (
    <article className="post-card">
      <div className="post-meta">
        <span className="post-tag">Featured</span>
        <span className="post-time">Today</span>
      </div>
      <h2>Google Chrome</h2>
      <div className="post-divider" />
      <p>
        Google Chrome is a web browser developed by Google, released in 2008.
        Chrome is the world's most popular web browser today!
      </p>
    </article>
  );
}

export default Post;
