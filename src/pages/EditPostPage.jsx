import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FiEdit3, FiArrowLeft } from "react-icons/fi";
import PostForm from "../components/PostForm";
import { useBlog } from "../context/BlogContext";
import "./FormPage.css";

export default function EditPostPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { posts, updatePost } = useBlog();
  const [submitting, setSubmitting] = useState(false);

  const post = useMemo(() => posts.find((item) => item._id === id), [id, posts]);

  async function handleEdit(formData) {
    setSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 600));
    updatePost(id, formData);
    setSubmitting(false);
    navigate(`/posts/${id}`);
  }

  if (!post) {
    return (
      <div className="page-wrapper">
        <div className="form-page-container">
          <div className="form-page-header">
            <div className="form-page-icon">
              <FiEdit3 />
            </div>
            <div>
              <h1>Edit Post</h1>
              <p>The post you are trying to edit does not exist.</p>
            </div>
          </div>

          <div className="empty-state">
            <h3>Post not found</h3>
            <p>This post may have been removed.</p>
            <Link to="/" className="btn btn-primary">
              <FiArrowLeft /> Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="form-page-container">
        <div className="form-page-header">
          <div className="form-page-icon">
            <FiEdit3 />
          </div>

          <div>
            <h1>Edit Post</h1>
            <p>Refine your article and publish the update.</p>
          </div>
        </div>

        <PostForm
          initialData={post}
          onSubmit={handleEdit}
          submitting={submitting}
        />
      </div>
    </div>
  );
}
