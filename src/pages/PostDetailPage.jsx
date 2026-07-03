import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import "./PostDetailPage.css";
import {
  FiArrowLeft,
  FiCalendar,
  FiClock,
  FiTag,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";

import CategoryBadge from "../components/CategoryBadge";
import { useBlog } from "../context/BlogContext";

export default function PostDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { posts, deletePost } = useBlog();

  const post = useMemo(() => posts.find((item) => item._id === id), [id, posts]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  function formatDate(isoString) {
    return new Date(isoString).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  function getInitials(name) {
    return name
      .split(" ")
      .slice(0, 2)
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  }

  async function handleDelete() {
    setDeleting(true);

    await new Promise((resolve) => setTimeout(resolve, 500));
    deletePost(id);
    navigate("/");
  }

  if (!post) {
    return (
      <div className="page-wrapper">
        <div className="detail-container">
          <div className="detail-error">
            Post not found. It may have been deleted.
          </div>

          <Link to="/" className="btn btn-ghost">
            <FiArrowLeft /> Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="detail-container">
        <Link to="/" className="detail-back">
          <FiArrowLeft /> All Posts
        </Link>

        <header className="detail-header">
          <CategoryBadge category={post.category} />

          <h1 className="detail-title">{post.title}</h1>

          <p className="detail-excerpt">{post.excerpt}</p>

          <div className="detail-meta">
            <div className="detail-author">
              <div className="author-avatar-lg">{getInitials(post.author)}</div>

              <div>
                <p className="detail-author-name">{post.author}</p>
                <p className="detail-author-date">{formatDate(post.createdAt)}</p>
              </div>
            </div>

            <div className="detail-stats">
              <span>
                <FiCalendar /> {formatDate(post.createdAt)}
              </span>

              <span>
                <FiClock /> {post.readTime} min read
              </span>
            </div>
          </div>
        </header>

        <hr className="detail-divider" />

        <div className="detail-body">
          {post.content.split("\n\n").map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {post.tags && post.tags.length > 0 && (
          <div className="detail-tags">
            <FiTag />

            {post.tags.map((tag) => (
              <span key={tag} className="detail-tag">
                {tag}
              </span>
            ))}
          </div>
        )}

        <hr className="detail-divider" />

        <div className="detail-actions">
          <Link to="/" className="btn btn-ghost">
            <FiArrowLeft /> Back to Posts
          </Link>

          <div className="detail-actions-right">
            <Link to={`/edit/${post._id}`} className="btn btn-secondary">
              <FiEdit2 /> Edit Post
            </Link>

            <button
              className="btn btn-danger"
              onClick={() => setShowDeleteConfirm(true)}
              disabled={deleting}
            >
              <FiTrash2 /> {deleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>

        {showDeleteConfirm && (
          <div className="delete-dialog">
            <div className="delete-dialog__box">
              <h3>Delete this post?</h3>

              <p>
                <strong>"{post.title}"</strong> will be permanently removed.
                This cannot be undone.
              </p>

              <div className="delete-dialog__actions">
                <button
                  className="btn btn-ghost"
                  onClick={() => setShowDeleteConfirm(false)}
                >
                  Cancel
                </button>

                <button
                  className="btn btn-danger"
                  onClick={handleDelete}
                  disabled={deleting}
                >
                  <FiTrash2 />
                  {deleting ? "Deleting..." : "Yes, Delete"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}