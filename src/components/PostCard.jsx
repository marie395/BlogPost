// import { Link } from "react-router-dom";
// import { FiClock, FiCalendar, FiArrowRight } from "react-icons/fi";
// import CategoryBadge from "./CategoryBadge";
// import "./PostCard.css";
// //Format the date so that instead of 2025:05:01, it shows "1 May 2025"
// function formDate(isoString) {
//   return new Date(isoString).toLocaleDateString("en-GB", {
//     day: "numeric",
//     month: "short",
//     year: "numeric",
//   });
// }

// //Get a person's initials from their full name
// // "Tchoukeu Andrick" -> "TA"

// function getInitials(name) {
//   return name
//     .split(" ")
//     .slice(0, 2)
//     .map((n) => n[0])
//     .join("")
//     .toUpperCase();
// }
// //The PostCard component recieves one post object as a group
// export default function PostCard({ post }) {
//   return (
//     <article className="post-card">
//       {/*Top row: category badge on left, date/read time on right */}
//       <div className="post-card_header">
//         <CategoryBadge category={post.category} />
//         <div className="post-card_meta">
//           <span>
//             <FiCalendar /> {formDate(post.createdAt)}
//           </span>
//           <span>
//             <FiClock /> {post.readTime} min
//           </span>
//         </div>
//       </div>
//       {/*Postr title: clicking it goes to the detail page */}
//       <h2 className="post-card_title">
//         <Link to={`/posts/${post.id}`}>{post.title}</Link>
//       </h2>
//       {/*Short excerpt limited to first 25 words */}
//       <p className="post-card_excerpt">
//         {(post.excerpt || " ").split(" ").slice(0, 25).join(" ")}...
//       </p>
//       {/*Footer: author on the left, read more link to the right */}
//       <div className="post-card_footer">
//         <div className="post-card_author">
//           {/*Avatar: a circle with the author's initials */}
//           <div className="author-avatar">{getInitials(post.author)}</div>
//           <span>{post.author}</span>
//         </div>
//         <Link to={`/posts/${post.id}`} className="post-card_link">
//           Read more <FiArrowRight />
//         </Link>
//       </div>
//     </article>
//   );
// }

import { Link } from "react-router-dom";
import { FiClock, FiCalendar, FiArrowRight } from "react-icons/fi";
import CategoryBadge from "./CategoryBadge";
import "./PostCard.css";

// Format the date so that instead of 2025:05:01, it shows "1 May 2025"
function formatDate(isoString) {
  return new Date(isoString).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// Get a person's initials from their full name // "Tchoukeu Andrick" -> "TA"
function getInitials(name) {
  if (!name) return "";
  return name
    .split(" ") // Fixed: Split by space, not empty string
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

// The PostCard component receives one post object as a prop
export default function PostCard({ post }) {
  return (
    <article className="post-card">
      {/* Top row: category badge on left, date/read time on right */}
      <div className="post-card_header">
        {/* Fixed: changed postMessage to post */}
        <CategoryBadge category={post.category} />
        <div className="post-card_meta">
          <span>
            <FiCalendar /> {formatDate(post.createdAt)}
          </span>
          <span>
            <FiClock /> {post.readTime} min
          </span>
        </div>
      </div>

      {/* Post title: clicking it goes to the detail page */}
      <h2 className="post-card_title">
        <Link to={`/posts/${post._id}`}>{post.title}</Link>
      </h2>

      {/* Short excerpt limited to first 25 words */}
      <p className="post-card_excerpt">
        {(post.excerpt || "").split(" ").slice(0, 25).join(" ")}...
      </p>

      {/* Footer: author on the left, read more link to the right */}
      <div className="post-card_footer">
        <div className="post-card_author">
          {/* Avatar: a circle with the author's initials */}
          <div className="author-avatar">{getInitials(post.author)}</div>
          <span>{post.author}</span>
        </div>
        <Link to={`/posts/${post._id}`} className="post-card_link">
          Read more <FiArrowRight />
        </Link>
      </div>
    </article>
  );
}
