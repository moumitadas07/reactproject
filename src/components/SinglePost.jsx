// SinglePost.js
import React from 'react';
import { useParams } from 'react-router-dom';
import banner from '../assets/contactbanner.jpg'
import PostData from '../components/data/posts.json';

function SinglePost() {
  const { id } = useParams();
  const post = PostData.find((p) => p.id === id);

  if (!post) {
    return <div>Post not found</div>;
  }

  return (
    <>
        <div>
            <img src={banner} style={{ width: "100%", height: "400px", objectFit:"cover"}}/>
        </div>
        <div className="single-post">
        <h1>{post.title}</h1>
        <p>{post.date}</p>
        <img src={post.image} alt={post.title} />
        <p>{post.content}</p>
        </div>
    </>
 
  );
}

export default SinglePost;
