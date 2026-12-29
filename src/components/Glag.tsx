import { person } from "../data";
import { external } from "../links";

const boxes = [
  { x: 60, color: "#ff8a5c" },
  { x: 200, color: "#ffd27a" },
  { x: 340, color: "#f7a8c4" },
];

const rows = [0, 1, 2, 3];

const Envelope = ({ color }: { color: string }) => (
  <g>
    <rect x="-17" y="-12" width="34" height="24" rx="4" fill={color} />
    <path d="M-16 -10L0 3L16 -10" fill="none" stroke="#08302a" strokeWidth="2.5" />
  </g>
);

const Glag = () => (
  <section className="glag" aria-labelledby="glag">
    <div className="wrap split">
      <div>
        <h2 id="glag">GLAG</h2>
        <p className="lead">
          Plusieurs boîtes Gmail, une seule page, aucun mot de passe stocké.
        </p>
        <p>
          Chaque compte se connecte avec Google OAuth 2.0. Les jetons sont
          chiffrés en AES-GCM côté serveur et ne passent jamais par le
          navigateur.
        </p>
        <p className="stack">Java, Spring Boot, PostgreSQL, API Gmail, React</p>
        <div className="actions">
          <a className="button" href={`${person.github}/GLAG`} {...external}>
            Lire le code
          </a>
        </div>
      </div>

      <svg
        className="flow"
        viewBox="0 0 400 520"
        role="img"
        aria-label="Trois boîtes Gmail passent par une connexion chiffrée et arrivent dans une seule boîte de réception"
      >
        {boxes.map(({ x, color }) => (
          <path
            key={x}
            d={`M${x} 90C${x} 170 200 130 200 215`}
            fill="none"
            stroke={color}
            strokeWidth="3"
            strokeDasharray="2 9"
            strokeLinecap="round"
          />
        ))}
        <path d="M200 215V320" stroke="#fff4e4" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />

        {boxes.map(({ x, color }, index) => (
          <g key={x} className="traveller">
            <Envelope color={color} />
            <animateMotion
              dur="4.2s"
              begin={`${index * 1.4}s`}
              repeatCount="indefinite"
              calcMode="spline"
              keyTimes="0;0.45;0.55;1"
              keyPoints="0;0.62;0.62;1"
              keySplines=".5 0 .3 1;0 0 1 1;.5 0 .3 1"
              path={`M${x} 60C${x} 170 200 130 200 215V335`}
            />
          </g>
        ))}

        {boxes.map(({ x, color }) => (
          <g key={x}>
            <circle cx={x} cy="52" r="42" fill="#0c4a40" stroke={color} strokeWidth="3" />
            <g transform={`translate(${x} 52)`}>
              <Envelope color={color} />
            </g>
          </g>
        ))}

        <g className="lock">
          <circle cx="200" cy="215" r="36" fill="#fff4e4" />
          <path d="M189 212v-8a11 11 0 0 1 22 0v8" fill="none" stroke="#08302a" strokeWidth="5" />
          <rect x="183" y="211" width="34" height="25" rx="5" fill="#08302a" />
        </g>

        <rect x="40" y="320" width="320" height="190" rx="14" fill="#fff4e4" />
        <text x="62" y="353" fontSize="17" fontWeight="750" fill="#08302a">
          Toutes les boîtes
        </text>
        {rows.map((row) => (
          <g key={row} className="mail" style={{ animationDelay: `${row * 1.4}s` }}>
            <rect x="52" y={368 + row * 33} width="296" height="27" rx="6" fill="#d5ead9" />
            <circle cx="70" cy={381.5 + row * 33} r="6" fill={boxes[row % 3].color} />
            <rect x="86" y={377.5 + row * 33} width={70 + ((row * 29) % 40)} height="8" rx="4" fill="#08302a" />
            <rect x="206" y={377.5 + row * 33} width={90 - ((row * 23) % 40)} height="8" rx="4" fill="#5c8f7e" />
          </g>
        ))}
      </svg>
    </div>
  </section>
);

export default Glag;
