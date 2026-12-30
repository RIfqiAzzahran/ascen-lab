import { useState } from "react";
import { t } from "../i18n";
import { colors, mono } from "../theme";

const initialsOf = (name) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

/**
 * Gambar proyek. Kalau `src` kosong atau gagal dimuat, tampil placeholder
 * bergaris dengan inisial nama proyek — jadi layout tidak pernah bolong.
 */
export default function Thumbnail({ src, name }) {
  const [failed, setFailed] = useState(false);
  const showPlaceholder = !src || failed;

  const frame = {
    position: "relative",
    aspectRatio: "16 / 10",
    borderRadius: "10px",
    overflow: "hidden",
    background: colors.bg,
  };

  if (showPlaceholder) {
    return (
      <div
        className="thumb"
        style={{
          ...frame,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "6px",
          backgroundImage: `repeating-linear-gradient(45deg, ${colors.border} 0 1px, transparent 1px 10px)`,
        }}
        role="img"
        aria-label={t(
          `Pratinjau ${name} belum tersedia`,
          `Preview of ${name} not available yet`
        )}
      >
        <span
          style={{
            fontFamily: mono,
            fontSize: "20px",
            letterSpacing: "0.1em",
            color: colors.textMuted,
          }}
        >
          {initialsOf(name)}
        </span>
        <span
          style={{
            fontFamily: mono,
            fontSize: "9px",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: colors.textDim,
          }}
        >
          {t("Pratinjau segera", "Preview coming soon")}
        </span>
      </div>
    );
  }

  return (
    <div className="thumb" style={frame}>
      <img
        src={src}
        alt={t(`Pratinjau proyek ${name}`, `Preview of the ${name} project`)}
        loading="lazy"
        onError={() => setFailed(true)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
      />
    </div>
  );
}
