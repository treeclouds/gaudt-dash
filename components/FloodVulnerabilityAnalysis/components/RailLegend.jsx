// components/RailLegend.jsx
// Transit line color legend — shown in Rail Buffer view (Image B).
// Displays each transit line's official color next to its name so users
// can identify which color belongs to which route.
// Uses inline styles to match RasterLegend's pattern (same bottom-right slot).

export default function RailLegend({ items = [], title = "Transit Lines" }) {
  if (!items.length) return null;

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
        zIndex: 10,
        maxHeight: "40vh",
        overflowY: "auto",
      }}
    >
      {title && (
        <div style={{ fontWeight: "bold", marginBottom: 8 }}>{title}</div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {items.map(({ name, color }) => (
          <div
            key={name}
            style={{ display: "flex", alignItems: "center", gap: 8 }}
          >
            <span
              style={{
                display: "inline-block",
                width: 22,
                height: 4,
                borderRadius: 2,
                background: color,
                flexShrink: 0,
              }}
            />
            <span>{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
