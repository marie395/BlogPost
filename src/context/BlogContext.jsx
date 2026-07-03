import { createContext, useContext, useMemo, useState } from "react";
import { initialPosts as seedPosts } from "../data/mockPosts";

const BlogContext = createContext(null);

export function BlogProvider({ children }) {
  const [posts, setPosts] = useState(seedPosts);

  function addPost(formData) {
    const newPost = {
      _id: String(Date.now()),
      title: formData.title,
      excerpt: formData.excerpt,
      content: formData.content,
      author: "You",
      category: formData.category || "Technology",
      tags: formData.tags || [],
      readTime: Math.max(3, Math.ceil(formData.content.trim().split(/\s+/).length / 180)),
      createdAt: new Date().toISOString(),
    };

    setPosts((prev) => [newPost, ...prev]);
  }

  function updatePost(id, formData) {
    setPosts((prev) =>
      prev.map((post) =>
        post._id === id
          ? {
              ...post,
              title: formData.title,
              excerpt: formData.excerpt,
              content: formData.content,
              category: formData.category || post.category,
              tags: formData.tags || [],
              readTime: Math.max(3, Math.ceil(formData.content.trim().split(/\s+/).length / 180)),
            }
          : post
      )
    );
  }

  function deletePost(id) {
    setPosts((prev) => prev.filter((post) => post._id !== id));
  }

  function getPostById(id) {
    return posts.find((post) => post._id === id);
  }

  const value = useMemo(
    () => ({ posts, addPost, updatePost, deletePost, getPostById }),
    [posts]
  );

  return <BlogContext.Provider value={value}>{children}</BlogContext.Provider>;
}

export function useBlog() {
  const context = useContext(BlogContext);

  if (!context) {
    throw new Error("useBlog must be used within a BlogProvider");
  }

  return context;
}
