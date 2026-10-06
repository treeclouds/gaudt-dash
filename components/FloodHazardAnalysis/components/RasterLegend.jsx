import Switch from "@mui/material/Switch";

function formatValue(value) {
  if (value === 0) return "0";
  if (Number.isInteger(value)) return String(value);
  if (Math.abs(value) < 0.001) return value.toExponential(2);
  return Number(value).toFixed(3);
}

export default function RasterLegend({
  colorScale = [],
  title,
  checked,
  onToggle,
}) {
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
      {(title || onToggle) && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 8,
            marginBottom: 8,
          }}
        >
          {title ? (
            <div style={{ fontWeight: "bold" }}>{title}</div>
          ) : (
            <span />
          )}
          {onToggle && (
            <Switch
              checked={Boolean(checked)}
              onChange={onToggle}
              size="small"
              inputProps={{
                "aria-label": `Toggle ${title ?? "layer"} layer`,
              }}
            />
          )}
        </div>
      )}

      <div
        style={{
          width: "100%",
          height: 20,
          border: "1px solid #ccc",
          borderRadius: 2,
          background: gradient,
        }}
      />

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
