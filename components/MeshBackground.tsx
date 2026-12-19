// Server component — lueurs en dégradés radiaux (sans filter: blur)

const blobBlue =
  "radial-gradient(circle at 50% 50%, rgba(59,130,246,0.38) 0%, rgba(59,130,246,0.12) 35%, transparent 68%)";

const blobViolet =
  "radial-gradient(circle at 50% 50%, rgba(139,92,246,0.36) 0%, rgba(139,92,246,0.1) 35%, transparent 68%)";

const blobWarm =
  "radial-gradient(circle at 50% 50%, rgba(255,122,69,0.22) 0%, rgba(255,122,69,0.06) 35%, transparent 68%)";

export default function MeshBackground() {
  return (
    <div
      className="absolute inset-0 -z-20 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="mesh-blob animate-mesh-1"
        style={{
          width: "900px",
          height: "900px",
          background: blobBlue,
          top: "-35%",
          left: "-18%",
        }}
      />
      <div
        className="mesh-blob animate-mesh-2"
        style={{
          width: "820px",
          height: "820px",
          background: blobViolet,
          top: "-25%",
          right: "-18%",
        }}
      />
      <div
        className="mesh-blob animate-mesh-3"
        style={{
          width: "760px",
          height: "760px",
          background: blobWarm,
          top: "15%",
          left: "50%",
          marginLeft: "-380px",
        }}
      />
      {/* Fondu vers la couleur de fond en bas */}
      <div
        className="absolute inset-x-0 bottom-0 h-56"
        style={{
          background: "linear-gradient(to bottom, transparent, #05060B)",
        }}
      />
    </div>
  );
}
