import { bones, joints, VB } from "../data/figure";

function Grid() {
  const lines = [];
  for (let x = 40; x < VB.w; x += 40) {
    lines.push(
      <line
        key={`v-${x}`}
        x1={x}
        y1="28"
        x2={x}
        y2={VB.h - 28}
        stroke="#F4F4F0"
        strokeOpacity="0.05"
      />,
    );
  }
  for (let y = 40; y < VB.h; y += 40) {
    lines.push(
      <line
        key={`h-${y}`}
        x1="28"
        y1={y}
        x2={VB.w - 28}
        y2={y}
        stroke="#F4F4F0"
        strokeOpacity="0.05"
      />,
    );
  }
  return <g>{lines}</g>;
}

export default function FigureSkeleton({ children, frame = true }) {
  return (
    <svg
      viewBox={`0 0 ${VB.w} ${VB.h}`}
      className="h-auto w-full min-w-0"
      role="img"
      aria-label="Diagrama vetorial de um boxeador em guarda ortodoxa"
    >
      <Grid />
      {frame && (
        <g fill="none" stroke="#C8A96A" strokeOpacity="0.55" strokeWidth="1">
          <path d="M32 56 V32 H56" />
          <path d="M488 56 V32 H464" />
          <path d="M32 644 V668 H56" />
          <path d="M488 644 V668 H464" />
        </g>
      )}

      <ellipse
        cx={joints.sternum[0]}
        cy={joints.sternum[1]}
        rx="62"
        ry="78"
        transform={`rotate(-10 ${joints.sternum[0]} ${joints.sternum[1]})`}
        fill="none"
        stroke="#F4F4F0"
        strokeOpacity="0.28"
      />
      <ellipse
        cx={joints.pelvis[0]}
        cy={joints.pelvis[1] + 6}
        rx="46"
        ry="22"
        transform={`rotate(-8 ${joints.pelvis[0]} ${joints.pelvis[1]})`}
        fill="none"
        stroke="#F4F4F0"
        strokeOpacity="0.35"
      />
      <path
        d={`M ${joints.rearShoulder[0] - 8} ${joints.rearShoulder[1] + 8} C ${joints.rearShoulder[0] + 10} ${joints.rearShoulder[1] + 48}, ${joints.t12[0] + 36} ${joints.t12[1] - 10}, ${joints.t12[0] + 18} ${joints.t12[1] + 8}`}
        fill="none"
        stroke="#F4F4F0"
        strokeOpacity="0.28"
      />

      <g strokeLinecap="round">
        {bones.map(([a, b]) => {
          const [x1, y1] = joints[a];
          const [x2, y2] = joints[b];
          return (
            <g key={`${a}-${b}`}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#F4F4F0" strokeOpacity="0.07" strokeWidth="14" />
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#F4F4F0" strokeOpacity="0.82" strokeWidth="1.35" />
            </g>
          );
        })}
      </g>

      <circle cx={joints.head[0]} cy={joints.head[1]} r="34" fill="none" stroke="#F4F4F0" strokeOpacity="0.9" />
      <path
        d={`M ${joints.head[0] - 8} ${joints.head[1] - 6} h -18`}
        stroke="#F4F4F0"
        strokeOpacity="0.7"
      />
      <path
        d={`M ${joints.head[0] - 18} ${joints.head[1] + 10} q 16 22 36 10`}
        fill="none"
        stroke="#F4F4F0"
        strokeOpacity="0.45"
      />

      {[joints.leadWrist, joints.rearWrist].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${i === 0 ? -18 : 12})`}>
          <rect x="-18" y="-16" width="36" height="30" rx="10" fill="#09090B" stroke="#F4F4F0" strokeOpacity="0.9" />
          <path d="M -8 0 h 16 M 0 -8 v 16" stroke="#E11D48" strokeOpacity="0.9" />
        </g>
      ))}

      {children}
    </svg>
  );
}
