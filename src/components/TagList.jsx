import { colors, mono } from "../theme";

/** Label teknologi sebuah proyek. */
export default function TagList({ tags }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
      {tags.map((tag) => (
        <span
          key={tag}
          style={{
            fontFamily: mono,
            fontSize: "11px",
            padding: "4px 8px",
            background: colors.bg,
            border: `1px solid ${colors.border}`,
            borderRadius: "5px",
            color: colors.textMuted,
          }}
        >
          {tag}
        </span>
      ))}
    </div>
  );
}
