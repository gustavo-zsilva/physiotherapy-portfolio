import { motion, useReducedMotion } from "framer-motion";
import FigureSkeleton from "./FigureSkeleton";
import { joints } from "../data/figure";

const vectors = [
  {
    id: "ground",
    d: `M ${joints.rearHeel[0]} ${joints.rearHeel[1]} L ${joints.rearAnkle[0]} ${joints.rearAnkle[1]} L ${joints.rearKnee[0]} ${joints.rearKnee[1]} L ${joints.rearHip[0]} ${joints.rearHip[1]}`,
    color: "#C8A96A",
    label: "REAÇÃO DO SOLO",
    lx: 392,
    ly: 560,
  },
  {
    id: "hip",
    d: `M ${joints.rearHip[0] + 8} ${joints.rearHip[1] - 28} C ${joints.rearHip[0] + 54} ${joints.rearHip[1] - 10}, ${joints.rearHip[0] + 36} ${joints.rearHip[1] + 46}, ${joints.leadHip[0] + 20} ${joints.leadHip[1] + 8}`,
    color: "#C8A96A",
    label: "PIVÔ DO QUADRIL",
    lx: 348,
    ly: 348,
  },
  {
    id: "trunk",
    d: `M ${joints.rearHip[0]} ${joints.rearHip[1]} L ${joints.t12[0]} ${joints.t12[1]} L ${joints.sternum[0]} ${joints.sternum[1]} L ${joints.c7[0]} ${joints.c7[1]} L ${joints.leadShoulder[0]} ${joints.leadShoulder[1]}`,
    color: "#E11D48",
    label: "TORQUE TORÁCICO",
    lx: 36,
    ly: 300,
  },
  {
    id: "fist",
    d: `M ${joints.rearShoulder[0]} ${joints.rearShoulder[1]} L ${joints.rearElbow[0]} ${joints.rearElbow[1]} L ${joints.rearWrist[0]} ${joints.rearWrist[1]} L ${joints.rearWrist[0] - 36} ${joints.rearWrist[1] - 28}`,
    color: "#E11D48",
    label: "EIXO DO IMPACTO",
    lx: 36,
    ly: 132,
  },
];

export default function BoxerBlueprint() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="relative min-w-0"
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(225,29,72,0.16),transparent_68%)]" />
      <motion.div
        className="min-w-0"
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={reduce ? undefined : { duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <FigureSkeleton>
          <defs>
            <marker id="arrow-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.2 L 9 5 L 0 8.8" fill="none" stroke="#C8A96A" strokeWidth="1.2" />
            </marker>
            <marker id="arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.2 L 9 5 L 0 8.8" fill="none" stroke="#E11D48" strokeWidth="1.2" />
            </marker>
          </defs>

          {vectors.map((vector) => (
            <g key={vector.id}>
              <motion.path
                d={vector.d}
                fill="none"
                stroke={vector.color}
                strokeWidth="1.4"
                strokeDasharray="5 7"
                markerEnd={vector.color === "#E11D48" ? "url(#arrow-red)" : "url(#arrow-gold)"}
                animate={reduce ? undefined : { strokeDashoffset: [0, -24] }}
                transition={reduce ? undefined : { duration: 1.35, repeat: Infinity, ease: "linear" }}
              />
              <text
                x={vector.lx}
                y={vector.ly}
                fill="#A1A1AA"
                fontFamily="JetBrains Mono, monospace"
                fontSize="9"
                letterSpacing="1.4"
              >
                {vector.label}
              </text>
            </g>
          ))}

          {Object.entries(joints).map(([name, [x, y]]) => (
            <motion.circle
              key={name}
              cx={x}
              cy={y}
              r="2.4"
              fill={name === "rearWrist" || name === "rearAnkle" ? "#E11D48" : "#F4F4F0"}
              animate={reduce ? undefined : { opacity: [0.45, 1, 0.45] }}
              transition={reduce ? undefined : { duration: 2.8, repeat: Infinity, delay: (x % 7) / 10 }}
            />
          ))}

          <text
            x="36"
            y="96"
            fill="#C8A96A"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9"
            letterSpacing="1.6"
          >
            GUARDA // ORTODOXA
          </text>
          <text
            x="36"
            y="112"
            fill="#A1A1AA"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9"
            letterSpacing="1.2"
          >
            CADEIA SOLO — PUNHO
          </text>
        </FigureSkeleton>
      </motion.div>
    </motion.div>
  );
}
