export default function RailLegend({
  items = [],
  title = "Transit Lines",
  riskItems = [],
  riskTitle = "Risk Levels",
}) {
  if (!items.length && !riskItems.length) return null;

  const Row = ({ name, color, variant }) => (
    <div
      key={name}
      style={{ display: "flex", alignItems: "center", gap: 8 }}
    >
      <span
        style={{
          display: "inline-block",
          width: variant === "dot" ? 10 : 22,
          height: variant === "dot" ? 10 : 4,
          borderRadius: variant === "dot" ? "50%" : 2,
          background: color,
          flexShrink: 0,
        }}
      />
      <span>{name}</span>
    </div>
  );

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
      {items.length > 0 && (
        <>
          {title && (
            <div style={{ fontWeight: "bold", marginBottom: 8 }}>{title}</div>
          )}
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {items.map((item) => (
              <Row key={item.name} {...item} />
            ))}
          </div>
        </>
      )}

      {riskItems.length > 0 && (
        <>
          {items.length > 0 && (
            <div
              style={{
                borderTop: "1px solid #e5e7eb",
                marginTop: 8,
                marginBottom: 8,
              }}
            />
          )}
          {riskTitle && (
            <div style={{ fontWeight: "bold", marginBottom: 8 }}>
              {riskTitle}
            </div>
          )}
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {riskItems.map((item) => (
              <Row key={item.name} {...item} variant="dot" />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
