import { Link } from "react-router-dom";
import { FiPlusCircle } from "react-icons/fi";
import "./HomePage.css";
import PostCard from "../components/PostCard";
import { useBlog } from "../context/BlogContext";

export default function HomePage() {
  const { posts } = useBlog();

  return (
    <div className="page-wrapper">
      <div className="container">
        <section className="hero">
          <p className="hero_eyebrow">LocalHost Academy &bull; Blog</p>
          <h1 className="hero_title">
            Ideas worth <span className="hero_accent">sharing.</span>
          </h1>
          <p className="hero_subtitle">
            Deep dives on MERN development, career growth, and the tech
            ecosystem — written for developers who want to go further.
          </p>
          <Link to="/new" className="btn btn-primary hero_cta">
            <FiPlusCircle />
            Write a Post
          </Link>
        </section>

        <p className="posts-count">{posts.length} Posts</p>

        {posts.length === 0 ? (
          <div className="empty-state">
            <h3>No Posts Yet</h3>
            <p>Be the first to write a post</p>
            <Link to="/new" className="btn btn-primary hero_cta">
              <FiPlusCircle />
              Write a post
            </Link>
          </div>
        ) : (
          <div className="posts-grid">
            {posts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
