interface RoofDividerProps {
  from: string; // color of the section above (fills the peaks)
  to?: string; // background color of the section below
  flip?: boolean;
}

/**
 * A repeating gable-roof silhouette used as the transition between
 * sections — the one signature element the whole page is built around.
 * It's not decoration: it literally traces the pitch of a roof, tying
 * every section break back to the subject matter.
 */
export default function RoofDivider({ from, flip = false }: RoofDividerProps) {
  const peaks = 6;
  const width = 1200;
  const height = 64;
  const peakWidth = width / peaks;

  let path = `M0,${height} `;
  for (let i = 0; i < peaks; i++) {
    const x0 = i * peakWidth;
    const xMid = x0 + peakWidth / 2;
    const x1 = x0 + peakWidth;
    path += `L${x0},${height * 0.55} L${xMid},0 L${x1},${height * 0.55} `;
  }
  path += `L${width},${height} Z`;

  return (
    <div className={`roofline ${flip ? "rotate-180" : ""}`} aria-hidden="true">
      <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        <path d={path} fill={from} />
      </svg>
    </div>
  );
}
