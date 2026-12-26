/**
 * Decorative dots behind the closing call-to-action.
 * Positions are derived from a tiny deterministic sequence so the layout is stable
 * between renders without storing decorative coordinates in the content modules.
 */
const STAR_COUNT = 30;

function pseudoRandom(seed) {
  const value = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return value - Math.floor(value);
}

const STARS = Array.from({ length: STAR_COUNT }, (_, index) => {
  const size = pseudoRandom(index + 7) > 0.7 ? 2 : 1;
  return {
    left: `${(8 + pseudoRandom(index + 1) * 84).toFixed(2)}%`,
    top: `${(8 + pseudoRandom(index + 31) * 84).toFixed(2)}%`,
    size,
    opacity: 0.3 + pseudoRandom(index + 53) * 0.5,
  };
});

export function Starfield() {
  return (
    <div className="starfield" aria-hidden="true">
      {STARS.map((star, index) => (
        <span
          key={index}
          className="star"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
          }}
        ></span>
      ))}
    </div>
  );
}
