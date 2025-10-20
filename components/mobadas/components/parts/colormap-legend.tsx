import React from 'react';
import colormap from 'colormap';

const ColorLegend = ({ colormapName = 'jet', nshades = 10, width = 300, height = 20 }) => {
  const colors = colormap({
    colormap: colormapName,
    nshades,
    format: 'hex',
    alpha: 1
  });

  const boxWidth = width / nshades;

  return (
    <div style={{ display: 'flex', width: `${width}px`, height: `${height}px`, border: '1px solid #ccc' }}>
      {colors.map((color, index) => (
        <div
          key={index}
          style={{
            backgroundColor: color,
            width: `${boxWidth}px`,
            height: '100%'
          }}
        />
      ))}
    </div>
  );
};

export default ColorLegend;
