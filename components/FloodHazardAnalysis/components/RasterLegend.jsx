// components/RasterLegend.js

const GRADIENTS = {
  turbo: `linear-gradient(to top,
    #30123b 0%, #4145ab 15%, #2a9fd6 30%, #22c7a5 45%,
    #7fd34e 60%, #f1e51d 75%, #fca636 88%, #d9382b 100%)`,
  viridis: `linear-gradient(to top,
    #440154 0%, #31688e 25%, #35b779 70%, #fde725 100%)`,
  plasma: `linear-gradient(to top,
    #0d0887 0%, #7e03a8 25%, #cc4778 50%, #f89540 75%, #f0f921 100%)`,
};

function formatValue(value) {
  if (Math.abs(value) < 0.001) return value.toExponential(2);
  return Number(value).toFixed(3);
}

export default function RasterLegend({ raster, title }) {
  const gradient = GRADIENTS[raster.colormap] || GRADIENTS.turbo;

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
        width: 90,
      }}
    >
      <div style={{ fontWeight: "bold", marginBottom: 8 }}>{title}</div>
      <div style={{ display: "flex", alignItems: "stretch" }}>
        <div
          style={{
            width: 20,
            height: 160,
            border: "1px solid #ccc",
            borderRadius: 2,
            background: gradient,
          }}
        />
        <div
          style={{
            height: 160,
            marginLeft: 6,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <span>{formatValue(raster.max)}</span>
          <span>{formatValue(raster.min)}</span>
        </div>
      </div>
    </div>
  );
}
