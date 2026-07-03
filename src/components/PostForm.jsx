import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSave, FiX } from "react-icons/fi";
import { CATEGORIES } from "../data/mockPosts";
import "./PostForm.css";

// Default empty form state - used when creating a new post
const EMPTY_FORM = {
  title: "",
  excerpt: "",
  content: "",
  category: "Technology",
  tags: "", // Stored as a comma-separated string in the form
};

// Props:
// initialData - if provided, pre-fills the form (Edit mode)
// onSubmit - called when the form submits with valid data
// submitting - true while saving, disables the button
export default function PostForm({
  initialData = null,
  onSubmit,
  submitting = false,
}) {
  const navigate = useNavigate();
  const isEdit = !!initialData;

  // Initialize form state from initialData or empty defaults
  // When editing, convert tags array ["React", "MERN"] to "React, MERN"
  const [form, setForm] = useState(() => {
    if (!initialData) return { ...EMPTY_FORM };

    return {
      title: initialData.title || "",
      excerpt: initialData.excerpt || "",
      content: initialData.content || "",
      category: initialData.category || "Technology",
      tags: (initialData.tags || []).join(", "),
    };
  });

  const [errors, setErrors] = useState({});

  // Single handler for all input changes
  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear the error for the field being edited
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  }

  // Validation
  function validate() {
    const errs = {};

    if (!form.title.trim()) {
      errs.title = "Title is required.";
    } else if (form.title.trim().length > 120) {
      errs.title = "Title must be under 120 characters.";
    }

    if (!form.excerpt.trim()) {
      errs.excerpt = "Excerpt is required.";
    } else if (form.excerpt.trim().length > 300) {
      errs.excerpt = "Excerpt must be under 300 characters.";
    }

    if (!form.content.trim()) {
      errs.content = "Content body is required.";
    }

    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const errs = validate();

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    // Convert tags string back to array
    const payload = {
      ...form,
      tags: form.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

    await onSubmit(payload);
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      {/* Title */}
      <div className="form-group">
        <label htmlFor="title">Post Title *</label>

        <input
          type="text"
          id="title"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Write a clear, compelling headline..."
          className={errors.title ? "field-error-input" : ""}
        />

        <span className="field-hint">{form.title.length} / 120</span>

        {errors.title && (
          <span className="field-error-msg">{errors.title}</span>
        )}
      </div>

      {/* Category */}
      <div className="form-group">
        <label htmlFor="category">Category *</label>

        <select
          id="category"
          name="category"
          value={form.category}
          onChange={handleChange}
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Excerpt */}
      <div className="form-group">
        <label htmlFor="excerpt">Excerpt *</label>

        <textarea
          id="excerpt"
          name="excerpt"
          value={form.excerpt}
          onChange={handleChange}
          placeholder="A short 1–3 sentence summary shown on the post card..."
          rows={3}
          className={errors.excerpt ? "field-error-input" : ""}
        />

        <span className="field-hint">{form.excerpt.length} / 300</span>

        {errors.excerpt && (
          <span className="field-error-msg">{errors.excerpt}</span>
        )}
      </div>

      {/* Content */}
      <div className="form-group">
        <label htmlFor="content">Content *</label>

        <textarea
          id="content"
          name="content"
          value={form.content}
          onChange={handleChange}
          placeholder="Write your full post here. Use blank lines to separate paragraphs..."
          rows={18}
          className={errors.content ? "field-error-input" : ""}
        />

        <span className="field-hint">
          {form.content.trim()
            ? form.content.trim().split(/\s+/).length
            : 0}{" "}
          words
        </span>

        {errors.content && (
          <span className="field-error-msg">{errors.content}</span>
        )}
      </div>

      {/* Tags */}
      <div className="form-group">
        <label htmlFor="tags">Tags (optional, comma-separated)</label>

        <input
          type="text"
          id="tags"
          name="tags"
          value={form.tags}
          onChange={handleChange}
          placeholder="e.g. React, JavaScript, Tutorial"
        />

        <span className="field-hint">
          Separate each tag with a comma
        </span>
      </div>

      {/* Action Buttons */}
      <div className="form-actions">
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => navigate(-1)}
          disabled={submitting}
        >
          <FiX /> Cancel
        </button>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={submitting}
        >
          <FiSave />
          {" "}
          {submitting
            ? "Saving..."
            : isEdit
            ? "Update Post"
            : "Publish Post"}
        </button>
      </div>
    </form>
  );
}