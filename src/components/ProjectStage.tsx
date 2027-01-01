import type { Project } from "../projects";

const letters = [
  { y: 46, color: "#e8552f" },
  { y: 100, color: "#1f57d6" },
  { y: 154, color: "#c98a12" },
];

// GLAG has no screenshot: three mailboxes flow into one
const Mailboxes = () => (
  <svg className="mailboxes" viewBox="0 0 320 200" aria-hidden="true">
    {letters.map(({ y, color }) => (
      <path key={y} d={`M52 ${y}C120 ${y} 120 100 178 100`} fill="none" stroke={color} strokeWidth="2" strokeDasharray="1 7" strokeLinecap="round" />
    ))}
    {letters.map(({ y, color }, index) => (
      <g
        key={y}
        className="letter"
        style={{ offsetPath: `path("M52 ${y}C120 ${y} 120 100 178 100")`, animationDelay: `${index * -1.2}s` }}
      >
        <rect x="-13" y="-9" width="26" height="18" rx="3" fill={color} />
        <path d="M-12 -8L0 2L12 -8" fill="none" stroke="#fff" strokeWidth="2" />
      </g>
    ))}
    {letters.map(({ y, color }) => (
      <circle key={y} cx="42" cy={y} r="13" fill="#fff" stroke={color} strokeWidth="4" />
    ))}
    <rect x="176" y="26" width="124" height="148" rx="10" fill="#fff" />
    {[0, 1, 2, 3, 4].map((row) => (
      <g key={row} className="mail-row" style={{ animationDelay: `${row * 0.72}s` }}>
        <circle cx="193" cy={47 + row * 26.5} r="5.5" fill={letters[row % 3].color} />
        <rect x="206" y={41 + row * 26.5} width={48 + ((row * 17) % 30)} height="5" rx="2.5" fill="#2b2f3a" />
        <rect x="206" y={50 + row * 26.5} width={66 - ((row * 13) % 28)} height="4" rx="2" fill="#c3c8d2" />
      </g>
    ))}
  </svg>
);

const keys = [18, 26, 14, 22];

// A script takes the rows one after another and ticks them off
const Automation = () => (
  <svg className="automation" viewBox="0 0 320 200" aria-hidden="true">
    <rect x="52" y="22" width="216" height="156" rx="12" fill="#fff" />
    {[0, 1, 2, 3].map((row) => (
      <g key={row} transform={`translate(0 ${34 + row * 35})`}>
        <rect x="68" y="6" width="18" height="18" rx="5" fill="none" stroke="#b9bfd0" strokeWidth="2.5" />
        <g className="done" style={{ animationDelay: `${row * 0.8}s` }}>
          <rect x="67" y="5" width="20" height="20" rx="6" fill="#16865a" />
          <path d="M72 15l4 4 7-8" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <rect x="100" y="7" width={62 + ((row * 31) % 40)} height="6" rx="3" fill="#2b2f3a" />
        <rect x="100" y="18" width={92 - keys[row]} height="5" rx="2.5" fill="#c3c8d2" />
      </g>
    ))}
    <g className="robot">
      <path d="M0 0l17 7-7 3-3 7z" fill="#2b2f3a" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
    </g>
  </svg>
);

const ProjectStage = ({ project }: { project: Project }) => (
  <div className={`stage stage-${project.slug}`} aria-hidden="true">
    {project.image && <img src={project.image} alt="" />}
    {project.slug === "glag" && <Mailboxes />}
    {project.slug === "automatisation" && <Automation />}
  </div>
);

export default ProjectStage;
