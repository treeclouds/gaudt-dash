// components/RasterLegend.jsx
// Hazard boundary legend — driven by the shared `colorHazard` color scale
// (same source the map fill layer uses, so legend and map always match).

function formatValue(value) {
  if (value === 0) return "0";
  // Population-style counts read better grouped ("50,952"); the vulnerability
  // scores on this page are all < 1, so they're untouched by this branch.
  if (Number.isInteger(value)) {
    return Math.abs(value) >= 1000
      ? value.toLocaleString("en-US")
      : String(value);
  }
  if (Math.abs(value) < 0.001) return value.toExponential(2);
  return Number(value).toFixed(3);
}

export default function RasterLegend({
  colorScale = [],
  title,
  labelMode = "all",
}) {
  if (!colorScale?.length) return null;

  const values = colorScale.map((s) => s.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;

  // `labelMode="ends"` drops the intermediate ticks and keeps only the two
  // extremes. Used by the Population legend, whose domain is a continuous
  // count range — seven numeric ticks there would be noise, and only the
  // min/max are meaningful to read off. The gradient bar itself is unchanged.
  const labelled =
    labelMode === "ends"
      ? [colorScale[0], colorScale[colorScale.length - 1]]
      : colorScale;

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
        {labelled.map(({ value }, i) => {
          const left = ((value - min) / span) * 100;
          const transform =
            left <= 0
              ? "none"
              : left >= 100
                ? "translateX(-100%)"
                : "translateX(-50%)";
          return (
            <span
              // Index-suffixed: a degenerate domain (every feature the same
              // value) collapses all stops to one value, which would collide
              // on a bare `key={value}`.
              key={`${value}-${i}`}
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
