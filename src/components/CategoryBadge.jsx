// import the color mapping from the shared mock data file
import { CATEGORY_COLORS } from "../data/mockPosts";

export default function CategoryBadge({ category }) {
  // Look up the colors for this category
  // If the category doesn't exist in our map, use a default gray

  const colors = CATEGORY_COLORS[category] || {
    bg: "rgba(255, 255, 255, 0.1)",
    color: "#fff",
  };
  return (
    <span
      className="category-badge"
      style={{
        background: colors.bg,
        color: colors.color,
        padding: "3px 10px",
        borderRadius: "20px",
        fontSize: "11px",
        fontWeight: "700",
        textTransform: "uppercase",
        letterSpacing: "0.5px",
        display: "inline-block",
      }}
    >
      {category}
    </span>
  );
}
