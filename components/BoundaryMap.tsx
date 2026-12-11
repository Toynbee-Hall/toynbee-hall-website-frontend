/* A still OpenStreetMap map with an area outlined in red, such as the City of London boundary.
   Tiles are fixed at one zoom level and placed by percentage, with the outline drawn in an SVG on top,
   so the map scales with its column, needs no script and sets no cookies. */

const TILE = 256;
const ZOOM = 15;
const PADDING = 40; // map pixels of context around the outline

function project([lat, lon]: [number, number]) {
  const scale = TILE * 2 ** ZOOM;
  const sin = Math.sin((lat * Math.PI) / 180);
  return {
    x: ((lon + 180) / 360) * scale,
    y: (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * scale,
  };
}

export function BoundaryMap({ outline, title, label, className = '' }: {
  outline: [number, number][];
  /** Names the map for screen readers */
  title: string;
  /** Names the red line in the key under the map */
  label?: string;
  className?: string;
}) {
  const points = outline.map(project);
  const minX = Math.min(...points.map(p => p.x)) - PADDING;
  const maxX = Math.max(...points.map(p => p.x)) + PADDING;
  const minY = Math.min(...points.map(p => p.y)) - PADDING;
  const maxY = Math.max(...points.map(p => p.y)) + PADDING;
  const width = maxX - minX;
  const height = maxY - minY;

  const tiles: { x: number; y: number }[] = [];
  for (let x = Math.floor(minX / TILE); x <= Math.floor(maxX / TILE); x++) {
    for (let y = Math.floor(minY / TILE); y <= Math.floor(maxY / TILE); y++) tiles.push({ x, y });
  }
  const path = points.map((p, i) => `${i ? 'L' : 'M'}${(p.x - minX).toFixed(1)} ${(p.y - minY).toFixed(1)}`).join('') + 'Z';
  const pct = (n: number, of: number) => `${((n / of) * 100).toFixed(4)}%`;

  return <figure className={`boundary-map ${className}`}>
    <div className="boundary-map-canvas" role="img" aria-label={title} style={{ aspectRatio: `${width.toFixed(0)} / ${height.toFixed(0)}` }}>
      {tiles.map(t => <img key={`${t.x}-${t.y}`} src={`https://tile.openstreetmap.org/${ZOOM}/${t.x}/${t.y}.png`} alt="" loading="lazy" referrerPolicy="strict-origin-when-cross-origin"
        style={{ left: pct(t.x * TILE - minX, width), top: pct(t.y * TILE - minY, height), width: pct(TILE, width), height: pct(TILE, height) }}/>)}
      <svg viewBox={`0 0 ${width.toFixed(1)} ${height.toFixed(1)}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d={path}/>
      </svg>
    </div>
    <figcaption>
      {label && <span className="boundary-map-key"><span aria-hidden="true"/>{label}</span>}
      <span>Map data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a></span>
    </figcaption>
  </figure>;
}
