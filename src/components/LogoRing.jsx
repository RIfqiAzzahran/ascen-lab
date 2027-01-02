import { useEffect, useState } from "react";

const TURN_MS = 2600;

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

/** Letak logo di elips. Giliran 0 = paling depan: di bawah-tengah & terbesar. */
const placeAt = (turn, total) => {
  const angle = (turn / total) * 2 * Math.PI;
  const depth = (1 + Math.cos(angle)) / 2;

  return {
    "--x": Math.sin(angle).toFixed(3),
    "--y": Math.cos(angle).toFixed(3),
    "--scale": (0.34 + 0.66 * depth ** 3).toFixed(3),
    "--opacity": (0.3 + 0.7 * depth ** 2).toFixed(3),
    zIndex: Math.round(depth * 10),
  };
};

/**
 * Logo klien yang berputar. Setiap giliran semua logo maju satu tempat, dan
 * logo yang sampai di depan membesar. Berhenti sementara saat disentuh kursor.
 */
export default function LogoRing({ logos }) {
  const [front, setFront] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = setInterval(
      () => setFront((i) => (i + 1) % logos.length),
      TURN_MS
    );
    return () => clearInterval(timer);
  }, [paused, logos.length]);

  return (
    <ul
      className="logo-ring"
      // Hanya mouse: di layar sentuh, satu ketukan akan membuatnya terus berhenti.
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      {logos.map((logo, i) => (
        <li
          key={logo.src}
          title={logo.name}
          style={placeAt((i - front + logos.length) % logos.length, logos.length)}
        >
          <img
            src={logo.src}
            alt={logo.name}
            className={logo.invertOnDark ? "invert-on-dark" : undefined}
            style={{ transform: `scale(${logo.scale ?? 1})` }}
          />
        </li>
      ))}
    </ul>
  );
}
