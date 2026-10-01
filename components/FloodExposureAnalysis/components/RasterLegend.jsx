// components/RasterLegend.jsx
// Hazard boundary legend — driven by the shared `colorHazard` color scale
// (same source the map fill layer uses, so legend and map always match).

function formatValue(value) {
  if (value === 0) return "0";
  if (Number.isInteger(value)) return String(value);
  if (Math.abs(value) < 0.001) return value.toExponential(2);
  return Number(value).toFixed(3);
}

export default function RasterLegend({ colorScale = [], title }) {
  if (!colorScale.length) return null;

  const values = colorScale.map((s) => s.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;

  const gradient = `linear-gradient(to right, ${colorScale
    .map(({ value, color }) => `${color} ${((value - min) / span) * 100}%`)
    .join(", ")})`;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 20,
        right: 20,
        background: "rgba(255,255,255,0.95)",
        color: "#222",
        padding: 10,
        borderRadius: 6,
        fontFamily: "sans-serif",
        fontSize: 12,
        width: "clamp(300px, 42%, 640px)",
        zIndex: 10,
      }}
    >
      {title && (
        <div style={{ fontWeight: "bold", marginBottom: 8 }}>{title}</div>
      )}

      {/* gradient bar — left = lowest hazard, right = highest */}
      <div
        style={{
          width: "100%",
          height: 20,
          border: "1px solid #ccc",
          borderRadius: 2,
          background: gradient,
        }}
      />

      {/* value labels positioned proportionally along the bar */}
      <div style={{ position: "relative", height: 16, marginTop: 4 }}>
        {colorScale.map(({ value }) => {
          const left = ((value - min) / span) * 100;
          const transform =
            left <= 0
              ? "none"
              : left >= 100
                ? "translateX(-100%)"
                : "translateX(-50%)";
          return (
            <span
              key={value}
              style={{
                position: "absolute",
                left: `${left}%`,
                transform,
                color: "#666",
                whiteSpace: "nowrap",
              }}
            >
              {formatValue(value)}
            </span>
          );
        })}
      </div>
    </div>
  );
}
