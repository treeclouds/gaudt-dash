import React, { useState, useCallback } from "react";
import AutoSizer from "react-virtualized-auto-sizer";
import {
  VariableSizeGrid as Grid,
  GridChildComponentProps,
} from "react-window";
import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";
import Typography from "@mui/material/Typography";

/**
 * ScrollableThumbnailGallery (TypeScript + MUI v5)
 * ------------------------------------------------
 * Props:
 *  - images: string[] // 画像 URL 配列
 *
 * ◆ パフォーマンス
 *    ・react-window の VariableSizeGrid で仮想化
 *    ・<img loading="lazy"> ＋ overscan 行/列 = 2
 *
 * ◆ UI
 *    ・Material‑UI v5 でレイアウト／スライダー
 *    ・サムネイルサイズ (60–300px) を動的変更
 *
 * Example:
 *  const images = Array.from({ length: 1000 }, (_, i) =>
 *    `https://picsum.photos/id/${i % 200}/600/400`
 *  );
 *  <ScrollableThumbnailGallery images={images} />
 */

// === 型定義 ===
interface ScrollableThumbnailGalleryProps {
  images: string[];
}

interface CellData {
  images: string[];
  columnCount: number;
  size: number;
}

// === セルレンダラー ===
const Cell: React.FC<GridChildComponentProps<CellData>> = ({
  columnIndex,
  rowIndex,
  style,
  data,
}) => {
  const { images, columnCount, size } = data;
  const index = rowIndex * columnCount + columnIndex;
  if (index >= images.length) return null;

  return (
    <Box style={{ ...style, padding: 4 }}>
      <Box
        component="img"
        src={images[index]}
        loading="lazy"
        alt="thumbnail"
        sx={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          borderRadius: 2,
          boxShadow: 3,
          userSelect: "none",
        }}
        draggable={false}
        width={size}
        height={size}
      />
    </Box>
  );
};

// === メインコンポーネント ===
const ScrollableThumbnailGallery: React.FC<ScrollableThumbnailGalleryProps> = ({
  images = [],
}) => {
  // サムネイルサイズ (px)
  const [thumbSize, setThumbSize] = useState<number>(120);

  return (
    <Box display="flex" flexDirection="column" height="100%" width="100%" gap={2}>
      {/* Size Control */}
      <Box px={2}>
        <Typography variant="body2" gutterBottom>
          サムネイルサイズ: {thumbSize}px
        </Typography>
        <Slider
          value={thumbSize}
          min={60}
          max={300}
          step={10}
          onChange={(_, value) =>
            setThumbSize(Array.isArray(value) ? value[0] : value as number)
          }
          valueLabelDisplay="auto"
        />
      </Box>

      {/* Grid */}
      <Box flexGrow={1}>
        <AutoSizer disableWidth={false} disableHeight={false}>
          {({ width, height }: { width: number; height: number }) => {
            const columnCount = Math.max(1, Math.floor(width / thumbSize));
            const rowCount = Math.ceil(images.length / columnCount);

            return (
              <Grid
                columnCount={columnCount}
                rowCount={rowCount}
                columnWidth={() => thumbSize}
                rowHeight={() => thumbSize}
                height={height}
                width={width}
                overscanRowCount={2}
                overscanColumnCount={2}
                itemData={{ images, columnCount, size: thumbSize }}
              >
                {Cell}
              </Grid>
            );
          }}
        </AutoSizer>
      </Box>
    </Box>
  );
};

export default ScrollableThumbnailGallery;
