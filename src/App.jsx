import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import PostDetailPage from "./pages/PostDetailPage";
import CreatePostPage from "./pages/CreatePostPage";
import EditPostPage from "./pages/EditPostPage";
import { BlogProvider } from "./context/BlogContext";

export default function App() {
  return (
    <BlogProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/posts/:id" element={<PostDetailPage />} />
          <Route path="/posts/create" element={<CreatePostPage />} />
          <Route path="/new" element={<CreatePostPage />} />
          <Route path="/edit/:id" element={<EditPostPage />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </BlogProvider>
  );
}