import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiPlusCircle } from "react-icons/fi";
import PostForm from "../components/PostForm";
import { useBlog } from "../context/BlogContext";
import "./FormPage.css";

export default function CreatePostPage() {
  const navigate = useNavigate();
  const { addPost } = useBlog();
  const [submitting, setSubmitting] = useState(false);

  async function handleCreate(formData) {
    setSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 600));
    addPost(formData);
    setSubmitting(false);
    navigate("/");
  }

  return (
    <div className="page-wrapper">
      <div className="form-page-container">
        <div className="form-page-header">
          <div className="form-page-icon">
            <FiPlusCircle />
          </div>

          <div>
            <h1>Write a New Post</h1>
            <p>Share your ideas with the world.</p>
          </div>
        </div>

        <PostForm onSubmit={handleCreate} submitting={submitting} />
      </div>
    </div>
  );
}