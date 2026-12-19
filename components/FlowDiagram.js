// Hero: the career drawn as a process flow diagram.
// Feed (school) -> distillation column (B.Tech) -> reactor (M.Tech)
// -> heat exchanger (teaching) -> product (next role).

const TRAYS = [80, 110, 140, 170, 200, 230];

export default function FlowDiagram({ profile }) {
  const school = profile.education.find((e) => e.degree.startsWith('Higher'));
  const btech = profile.education.find((e) => e.degree.startsWith('B.Tech'));
  const mtech = profile.education.find((e) => e.degree.startsWith('M.Tech'));
  const job = profile.experience[0];

  const label =
    `Career shown as a process flow diagram: school, finished ${school.year}, feeds a B.Tech in Petrochemical Technology ` +
    `(${btech.year}, ${btech.honour.toLowerCase()}), then an M.Tech in Chemical Engineering (${mtech.year}), ` +
    `then ${job.title} from ${job.period}. The product stream is the next faculty position.`;

  return (
    <figure className="pfd">
      <div className="pfd-scroll" tabIndex={0} role="region" aria-label="Career flow diagram (scrolls sideways on small screens)">
        <svg viewBox="0 0 980 300" role="img" aria-label={label} xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" className="pfd-arrowhead" />
            </marker>
          </defs>

          {/* Process lines */}
          <path className="pipe pipe-1" pathLength="1" d="M20 200 H120" markerEnd="url(#arrow)" />
          <path className="pipe pipe-2" pathLength="1" d="M212 92 H262 V200 H372" markerEnd="url(#arrow)" />
          <path className="pipe pipe-3" pathLength="1" d="M480 200 H600" markerEnd="url(#arrow)" />
          <path className="pipe pipe-4" pathLength="1" d="M700 200 H760 V120 H860" markerEnd="url(#arrow)" />
          <path className="pipe pipe-dashed" d="M860 120 H960" markerEnd="url(#arrow)" />

          {/* Stream tags (years) */}
          <g className="tag"><rect x="52" y="168" width="44" height="22" rx="3" /><text x="74" y="183">{school.year}</text></g>
          <g className="tag"><rect x="300" y="168" width="44" height="22" rx="3" /><text x="322" y="183">{btech.year}</text></g>
          <g className="tag"><rect x="518" y="168" width="44" height="22" rx="3" /><text x="540" y="183">{mtech.year}</text></g>
          <g className="tag"><rect x="770" y="130" width="72" height="22" rx="3" /><text x="806" y="145">{job.years}</text></g>

          {/* Feed */}
          <text className="unit-name" x="20" y="232">School</text>
          <text className="unit-sub" x="20" y="250">HSC {school.score}</text>

          {/* Distillation column: B.Tech */}
          <g className="unit">
            <rect x="128" y="40" width="84" height="220" rx="42" />
            {TRAYS.map((y, i) => (
              <line key={y} className="tray" x1={i % 2 ? 140 : 152} y1={y} x2={i % 2 ? 188 : 200} y2={y} />
            ))}
          </g>
          <g className="medal" transform="translate(212 52)">
            <circle r="13" />
            <text y="4.5">Au</text>
          </g>
          <text className="unit-name" x="170" y="284" textAnchor="middle">B.Tech</text>

          {/* Reactor: M.Tech */}
          <g className="unit">
            <rect x="380" y="120" width="100" height="140" rx="30" />
            <line className="tray" x1="430" y1="96" x2="430" y2="220" />
            <path className="tray" d="M408 220 h44" />
            <rect x="420" y="86" width="20" height="10" rx="2" />
          </g>
          <text className="unit-name" x="430" y="284" textAnchor="middle">M.Tech</text>

          {/* Heat exchanger: Assistant Professor */}
          <g className="unit">
            <circle cx="650" cy="200" r="50" />
            <path className="tray" d="M606 200 l12 -18 l14 36 l14 -36 l14 36 l14 -36 l14 36 l10 -18" />
          </g>
          <text className="unit-name" x="650" y="284" textAnchor="middle">Assistant Professor</text>

          {/* Product */}
          <text className="unit-name product" x="862" y="150">Next</text>
          <text className="unit-sub" x="862" y="168">Faculty position</text>
        </svg>
      </div>
      <figcaption>
        Feed to product: school, a gold-medal B.Tech in Petrochemical Technology, an M.Tech in Chemical Engineering,
        three years teaching petrochemical engineering, and now a faculty role.
      </figcaption>
    </figure>
  );
}
