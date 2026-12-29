import { star } from "./tile";

const TILE = 100;
const FACE = { x: 300, y: 300, radius: 246 };

/** The portrait, set into a wall of tiles as one large star. */
export default function Tiles() {
  return (
    <svg className="tiles" viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Portrait of Muhammad Zain, set in a wall of blue star tiles">
      <defs>
        <pattern id="tile" width={TILE} height={TILE} patternUnits="userSpaceOnUse">
          <rect width={TILE} height={TILE} fill="#17409a" />
          <path d={star(50, 50, 50)} fill="#22a6b8" stroke="#f4f8fa" strokeWidth="4" />
          <path d={star(50, 50, 27)} fill="#f4f8fa" />
          <path d={star(50, 50, 15)} fill="#17409a" />
          {[0, TILE].flatMap((x) => [0, TILE].map((y) => <path key={`${x} ${y}`} d={star(x, y, 13)} fill="#f4f8fa" />))}
        </pattern>
        <clipPath id="face"><path d={star(FACE.x, FACE.y, FACE.radius)} /></clipPath>
      </defs>
      {/* Larger than the view, because a wide or tall box shows more of the wall */}
      <rect x="-1000" y="-1000" width="2600" height="2600" fill="url(#tile)" />
      <path d={star(FACE.x, FACE.y, FACE.radius + 20)} fill="#f4f8fa" />
      <image href="/images/muhammad-zain.jpg" x="24" y="10" width="552" height="690" clipPath="url(#face)" />
    </svg>
  );
}
