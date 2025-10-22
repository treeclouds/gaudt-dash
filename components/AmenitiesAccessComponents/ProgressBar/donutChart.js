import React, { useEffect, useState } from "react";

const DonutChart = ({ percentage = 0, color = "#EF4444", size = 120 }) => {
  const stroke = 10;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  // ⏳ State untuk animasi
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Memulai animasi ketika komponen pertama kali dimuat
    const timeout = setTimeout(() => {
      setProgress(percentage); // Set target progress setelah 100ms
    }, 100);

    return () => clearTimeout(timeout); // Membersihkan timeout ketika komponen tidak lagi diperlukan
  }, [percentage]);

  const offset = circumference - (progress / 100) * circumference;

  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size}>
        {/* Background Circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#f0f0f0"
          strokeWidth={stroke}
          fill="none"
        />
        {/* Progress Circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{
            transition: "stroke-dashoffset 0.4s ease-in-out", // Animasi smooth
          }}
        />
      </svg>
      {/* Percentage Text */}
      <div
        className="h24-semibold"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      >
        {progress.toFixed(2)}%
      </div>
    </div>
  );
};

export default DonutChart;
