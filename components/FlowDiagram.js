// Hero: the career drawn as a process flow diagram.
// Feed (school) -> distillation column (B.Tech) -> reactor (M.Tech)
// -> heat exchanger (teaching) -> splitter drum (training and placement),
// whose two product streams go to industry partners and the alumni network.

const TRAYS = [80, 110, 140, 170, 200, 230];

export default function FlowDiagram({ profile }) {
  const school = profile.education.find((e) => e.degree.startsWith('Higher'));
  const btech = profile.education.find((e) => e.degree.startsWith('B.Tech'));
  const mtech = profile.education.find((e) => e.degree.startsWith('M.Tech'));
  const now = profile.experience.find((x) => x.current);
  const teaching = profile.experience.find((x) => !x.current);

  const label =
    `Career shown as a process flow diagram: school, finished ${school.year}, feeds a B.Tech in Petrochemical Technology ` +
    `(${btech.year}, ${btech.honour.toLowerCase()}), then an M.Tech in Chemical Engineering (${mtech.year}), ` +
    `then ${teaching.title} from ${teaching.period}, then ${now.title} at ${now.institute} from ${now.period}, ` +
    'whose two output streams go to industry partners and the alumni network.';

  return (
    <figure className="pfd">
      <div className="pfd-scroll" tabIndex={0} role="region" aria-label="Career flow diagram (scrolls sideways on small screens)">
        <svg viewBox="0 0 1040 310" role="img" aria-label={label} xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" className="pfd-arrowhead" />
            </marker>
          </defs>

          {/* Process lines */}
          <path className="pipe pipe-1" pathLength="1" d="M20 200 H100" markerEnd="url(#arrow)" />
          <path className="pipe pipe-2" pathLength="1" d="M192 92 H230 V200 H318" markerEnd="url(#arrow)" />
          <path className="pipe pipe-3" pathLength="1" d="M426 200 H522" markerEnd="url(#arrow)" />
          <path className="pipe pipe-4" pathLength="1" d="M630 200 H738" markerEnd="url(#arrow)" />
          <path className="pipe pipe-5" pathLength="1" d="M836 150 H880 V100 H1010" markerEnd="url(#arrow)" />
          <path className="pipe pipe-6" pathLength="1" d="M836 250 H880 V264 H1010" markerEnd="url(#arrow)" />

          {/* Stream tags (years) */}
          <g className="tag"><rect x="38" y="168" width="44" height="22" rx="3" /><text x="60" y="183">{school.year}</text></g>
          <g className="tag"><rect x="252" y="168" width="44" height="22" rx="3" /><text x="274" y="183">{btech.year}</text></g>
          <g className="tag"><rect x="452" y="168" width="44" height="22" rx="3" /><text x="474" y="183">{mtech.year}</text></g>
          <g className="tag"><rect x="648" y="168" width="72" height="22" rx="3" /><text x="684" y="183">{teaching.years}</text></g>

          {/* Feed */}
          <text className="unit-name" x="20" y="232">School</text>
          <text className="unit-sub" x="20" y="250">HSC {school.score}</text>

          {/* Distillation column: B.Tech */}
          <g className="unit">
            <rect x="108" y="40" width="84" height="220" rx="42" />
            {TRAYS.map((y, i) => (
              <line key={y} className="tray" x1={i % 2 ? 120 : 132} y1={y} x2={i % 2 ? 168 : 180} y2={y} />
            ))}
          </g>
          <g className="medal" transform="translate(192 52)">
            <circle r="13" />
            <text y="4.5">Au</text>
          </g>
          <text className="unit-name" x="150" y="288" textAnchor="middle">B.Tech</text>

          {/* Reactor: M.Tech */}
          <g className="unit">
            <rect x="326" y="120" width="100" height="140" rx="30" />
            <line className="tray" x1="376" y1="96" x2="376" y2="220" />
            <path className="tray" d="M354 220 h44" />
            <rect x="366" y="86" width="20" height="10" rx="2" />
          </g>
          <text className="unit-name" x="376" y="288" textAnchor="middle">M.Tech</text>

          {/* Heat exchanger: Assistant Professor */}
          <g className="unit">
            <circle cx="580" cy="200" r="50" />
            <path className="tray" d="M536 200 l12 -18 l14 36 l14 -36 l14 36 l14 -36 l14 36 l10 -18" />
          </g>
          <text className="unit-name" x="580" y="288" textAnchor="middle">Assistant Professor</text>

          {/* Splitter drum: Training and Placement Officer (current) */}
          <g className="unit unit-current">
            <rect x="746" y="96" width="90" height="190" rx="45" />
            <line className="tray" x1="760" y1="200" x2="822" y2="200" />
          </g>
          <g className="tag tag-now"><rect x="750" y="64" width="82" height="22" rx="3" /><text x="791" y="79">{now.years}</text></g>
          <text className="unit-name" x="791" y="306" textAnchor="middle">Training and Placement</text>

          {/* Product streams */}
          <text className="unit-name product" x="890" y="90">Industry partners</text>
          <text className="unit-name product" x="890" y="254">Alumni network</text>
        </svg>
      </div>
      <figcaption>
        From feed to product: school, a gold-medal B.Tech in Petrochemical Technology, an M.Tech in Chemical Engineering,
        three years teaching petrochemical engineering, and since 2024, training and placement at JJ College, where two
        streams leave the unit: graduates placed with industry partners, and an engaged alumni network.
      </figcaption>
    </figure>
  );
}
