import React, { useEffect, useRef, useState, ReactNode } from "react";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

const MIN_HEIGHT = 47;

type BottomResizablePanelProps = {
  children?: ReactNode;
  width: number | string;
  height: number;
  setHeight: React.Dispatch<React.SetStateAction<number>>;
  left?: number | string;
  contentWidth?: number | string;
};

export default function BottomResizablePanel({ 
  children, 
  width, 
  height, 
  setHeight, 
  left,
  contentWidth,
}: BottomResizablePanelProps) {
  const [maxHeight, setMaxHeight] = useState(600);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // const calcMax = () => Math.floor(window.innerHeight * 0.9);
    const calcMax = () => window.innerHeight - 50;
    const update  = () => {
      const max = calcMax();
      setMaxHeight(max);
      setHeight(h => Math.min(h, max));
    };
    update();                           // マウント直後に実行
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const startY = useRef(0);
  const startH = useRef(0);
  const dragging = useRef(false);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    startY.current = e.clientY;
    startH.current = height;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const delta = startY.current - e.clientY;
    const next = Math.max(
      MIN_HEIGHT,
      Math.min(startH.current + delta, maxHeight)
    );
    setHeight(next);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    dragging.current = false;
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
  };

  const onCloseOrOpen = () => {
    setAnimate(true);
    setHeight(height > MIN_HEIGHT ? MIN_HEIGHT : 380);
    setTimeout(() => {
      setAnimate(false);
    }, 300); // アニメーションの時間に合わせて調整
  };

  return (
    <Box
      sx={{
        width: width || "100%",
        left: left || "auto",
        position: "fixed",
        bottom: 0,
        right: 'auto',
        height,
        bgcolor: "background.paper",
        borderTop: 1,
        borderColor: "divider",
        overflow: "auto",
        zIndex: 1010,
        // transform: openPanel ? 'translateY(0)' : 'translateY(100%)',
        transition: animate ? 'height 0.2s ease-in-out' : 'none',
      }}
    >

      {/* ── 閉じるボタン ── */}
      <IconButton
        onClick={onCloseOrOpen}
        sx={{
          position: "absolute",
          top: 8,
          left: contentWidth ? `calc(${contentWidth} - 35px)` : `calc(${width} - 35px)`,
          zIndex: 20,
        }}
        size="small"
      >
        {height > MIN_HEIGHT ? <KeyboardArrowDownIcon /> : <KeyboardArrowUpIcon />}
      </IconButton>
      {/* ── ハンドル ── */}

      {/* <Box
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        sx={{
          position: "fixed", // ← fixedに変更
          top: `calc(${window.innerHeight - height}px)`, // 画面上部からパネルの高さ分下
          left: contentWidth ? `calc(${contentWidth} / 2)` : `calc(${width} / 2)`,
          // left: "0",
          transform: "translate(-50%, -50%)",
          width: contentWidth,
          height: 8,
          borderRadius: 4,
          bgcolor: "grey.400",
          cursor: "ns-resize",
          zIndex: 1300, // MUIのModalより上
          touchAction: "none",
          "&::before": {
            content: '""',
            position: "absolute",
            inset: "-20px",
          },
        }}
      /> */}
      <Box
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        sx={{
          position: "absolute",
          top: 0,
          // left: "50%",
          left: contentWidth ? `calc(${contentWidth} / 2)` : `calc(${width} / 2)`,
          transform: "translate(-50%, -50%)",
          width: 60,          // 見た目はそのまま
          height: 14,
          borderRadius: 4,
          bgcolor: "grey.400",
          cursor: "ns-resize",
          zIndex: 10,
          touchAction: "none",
          "&::before": {      // ヒットターゲット拡大
            content: '""',
            position: "absolute",
            inset: "-20px",   // 上下左右 +15px → 44px 以上
          },
        }}
      />
      {/* ── パネル内容 ── */}
      {children}
    </Box>
  );
}
