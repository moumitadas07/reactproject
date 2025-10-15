import React from 'react'
import banner from '../assets/blog.jpg'
import PostData from '../components/data/posts.json'
import { Link } from 'react-router'
const Blog = () => {
  return (
    <>
      <div>
          <img src={banner} style={{ width: "100%", height: "400px", objectFit:"cover"}}/>
      </div>
      <div className="posts-grid">
        {PostData.map((post) => (
          <div key={post.id} className="posts-content">
            <img src={post.image} alt={post.title} />
            <h2>{post.title}</h2>
            <p>{post.date}</p>
            <p>{post.content}</p>
            <Link to={`/post/${post.id}`} className="learn-more-button">Learn More
            </Link>
          </div>
        ))}
      </div>
    </>
  )
}
export default Blog
