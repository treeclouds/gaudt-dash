import React, { useRef, useState } from "react";

type Props = {
  open: boolean;
  onClose?: () => void;
  width?: string | number;
  height?: string | number;
  top?: string | number;
  left?: string | number;
  backgroundColor?: string; // ★ 追加: 背景色
  children?: React.ReactNode;
};

export default function MovablePanel({
  open,
  onClose,
  width = "400px",
  height = "400px",
  top = "50px",
  left = "50px",
  backgroundColor = "rgba(255, 255, 255, 0.92)", // ★ デフォルト色
  children,
}: Props) {
  const [pos, setPos] = useState<{ x: number; y: number }>({
    x: typeof left === "number" ? left : parseInt(left as string, 10) || 50,
    y: typeof top === "number" ? top : parseInt(top as string, 10) || 50,
  });
  const [size, setSize] = useState<{ w: number; h: number }>({
    w: typeof width === "number" ? width : parseInt(width as string, 10) || 400,
    h: typeof height === "number" ? height : parseInt(height as string, 10) || 300,
  });
  const dragging = useRef(false);
  const resizing = useRef<null | "right-bottom" | "left-bottom">(null);
  const offset = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const resizeStart = useRef<{ x: number; y: number; w: number; h: number; px: number }>({ x: 0, y: 0, w: 0, h: 0, px: 0 });

  // 画面サイズ取得
  const getWindowSize = () => ({
    w: window.innerWidth,
    h: window.innerHeight,
  });

  // ドラッグ・リサイズ時に画面外に出ないように補正
  const clampPosition = (x: number, y: number, w: number, h: number) => {
    const { w: winW, h: winH } = getWindowSize();
    const nx = Math.max(0, Math.min(x, winW - w));
    // y座標はappBar高さ分だけ下から
    const minY = 50;
    const ny = Math.max(minY, Math.min(y, winH - h));
    return { x: nx, y: ny };
  };

  // ドラッグ移動
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).classList.contains("resize-handle")) return;
    dragging.current = true;
    offset.current = {
      x: e.clientX - pos.x,
      y: e.clientY - pos.y,
    };
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (dragging.current) {
      const newX = e.clientX - offset.current.x;
      const newY = e.clientY - offset.current.y;
      const { x, y } = clampPosition(newX, newY, size.w, size.h);
      setPos({ x, y });
    }
    if (resizing.current === "right-bottom") {
      const dx = e.clientX - resizeStart.current.x;
      const dy = e.clientY - resizeStart.current.y;
      const newW = Math.max(150, resizeStart.current.w + dx);
      const newH = Math.max(100, resizeStart.current.h + dy);
      const { x, y } = clampPosition(pos.x, pos.y, newW, newH);
      setSize({ w: newW, h: newH });
      setPos({ x, y });
    }
    if (resizing.current === "left-bottom") {
      const dx = e.clientX - resizeStart.current.x;
      const dy = e.clientY - resizeStart.current.y;
      const newW = Math.max(150, resizeStart.current.w - dx);
      const newX = resizeStart.current.px + dx;
      const newH = Math.max(100, resizeStart.current.h + dy);
      const { x, y } = clampPosition(newW < 150 ? resizeStart.current.px : newX, pos.y, newW, newH);
      setSize({ w: newW, h: newH });
      setPos({ x, y });
    }
  };

  const handleMouseUp = () => {
    dragging.current = false;
    resizing.current = null;
    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", handleMouseUp);
  };

  // 右下リサイズハンドル
  const handleResizeMouseDownRB = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    resizing.current = "right-bottom";
    resizeStart.current = {
      x: e.clientX,
      y: e.clientY,
      w: size.w,
      h: size.h,
      px: pos.x,
    };
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  // 左下リサイズハンドル
  const handleResizeMouseDownLB = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    resizing.current = "left-bottom";
    resizeStart.current = {
      x: e.clientX,
      y: e.clientY,
      w: size.w,
      h: size.h,
      px: pos.x,
    };
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  // タッチ対応: ドラッグ移動
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).classList.contains("resize-handle")) return;
    if (e.touches.length !== 2) return; // 2本指のみ
    dragging.current = true;
    // 2本指の中心座標
    const x = (e.touches[0].clientX + e.touches[1].clientX) / 2;
    const y = (e.touches[0].clientY + e.touches[1].clientY) / 2;
    offset.current = {
      x: x - pos.x,
      y: y - pos.y,
    };
    document.addEventListener("touchmove", handleTouchMove, { passive: false });
    document.addEventListener("touchend", handleTouchEnd);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!dragging.current) return;
    if (e.touches.length !== 2) return; // 2本指のみ
    e.preventDefault();
    const x = (e.touches[0].clientX + e.touches[1].clientX) / 2;
    const y = (e.touches[0].clientY + e.touches[1].clientY) / 2;
    const newX = x - offset.current.x;
    const newY = y - offset.current.y;
    const { x: clampedX, y: clampedY } = clampPosition(newX, newY, size.w, size.h);
    setPos({ x: clampedX, y: clampedY });
  };

  const handleTouchEnd = () => {
    dragging.current = false;
    document.removeEventListener("touchmove", handleTouchMove);
    document.removeEventListener("touchend", handleTouchEnd);
  };

  // タッチ対応: リサイズ
  const handleResizeTouchStartRB = (e: React.TouchEvent<HTMLDivElement>) => {
    e.stopPropagation();
    resizing.current = "right-bottom";
    const touch = e.touches[0];
    resizeStart.current = {
      x: touch.clientX,
      y: touch.clientY,
      w: size.w,
      h: size.h,
      px: pos.x,
    };
    document.addEventListener("touchmove", handleResizeTouchMove, { passive: false });
    document.addEventListener("touchend", handleResizeTouchEnd);
  };

  const handleResizeTouchStartLB = (e: React.TouchEvent<HTMLDivElement>) => {
    e.stopPropagation();
    resizing.current = "left-bottom";
    const touch = e.touches[0];
    resizeStart.current = {
      x: touch.clientX,
      y: touch.clientY,
      w: size.w,
      h: size.h,
      px: pos.x,
    };
    document.addEventListener("touchmove", handleResizeTouchMove, { passive: false });
    document.addEventListener("touchend", handleResizeTouchEnd);
  };

  const handleResizeTouchMove = (e: TouchEvent) => {
    if (!resizing.current) return;
    e.preventDefault();
    const touch = e.touches[0];
    if (resizing.current === "right-bottom") {
      const dx = touch.clientX - resizeStart.current.x;
      const dy = touch.clientY - resizeStart.current.y;
      const newW = Math.max(150, resizeStart.current.w + dx);
      const newH = Math.max(100, resizeStart.current.h + dy);
      const { x, y } = clampPosition(pos.x, pos.y, newW, newH);
      setSize({ w: newW, h: newH });
      setPos({ x, y });
    }
    if (resizing.current === "left-bottom") {
      const dx = touch.clientX - resizeStart.current.x;
      const dy = touch.clientY - resizeStart.current.y;
      const newW = Math.max(150, resizeStart.current.w - dx);
      const newX = resizeStart.current.px + dx;
      const newH = Math.max(100, resizeStart.current.h + dy);
      const { x, y } = clampPosition(newW < 150 ? resizeStart.current.px : newX, pos.y, newW, newH);
      setSize({ w: newW, h: newH });
      setPos({ x, y });
    }
  };

  const handleResizeTouchEnd = () => {
    resizing.current = null;
    document.removeEventListener("touchmove", handleResizeTouchMove);
    document.removeEventListener("touchend", handleResizeTouchEnd);
  };

  if (!open) return null;
  return (
    <div
      style={{
        position: "absolute",
        top: pos.y,
        left: pos.x,
        width: size.w,
        height: size.h,
        background: backgroundColor,
        zIndex: 1201,
        cursor: dragging.current ? "grabbing" : "move",
        borderRadius: 8,
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
        userSelect: "none",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        touchAction: "none", // タッチ競合防止
      }}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
    >
      {/* 右上クローズボタン */}
      {onClose && (
        <button
          onClick={e => {
            e.stopPropagation();
            onClose();
          }}
          style={{
            position: "absolute",
            top: 8,
            right: 8,
            width: 28,
            height: 28,
            border: "none",
            background: "rgba(200,200,200,255)",
            borderRadius: "50%",
            cursor: "pointer",
            zIndex: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 0,
          }}
          aria-label="閉じる"
        >
          <svg width="16" height="16" viewBox="0 0 16 16">
            <line x1="4" y1="4" x2="12" y2="12" stroke="#333" strokeWidth="3" strokeLinecap="round" />
            <line x1="12" y1="4" x2="4" y2="12" stroke="#333" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </button>
      )}
      <div style={{ flex: 1, width: "100%", height: "100%", overflow: "auto" }}>
        {children}
      </div>
      {/* 右下リサイズハンドル */}
      <div
        className="resize-handle"
        style={{
          position: "absolute",
          width: 18,
          height: 18,
          right: 0,
          bottom: 0,
          cursor: "nwse-resize",
          background: "rgba(255,255,255,0.7)",
          borderRadius: "0 0 8px 0",
          zIndex: 10,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "flex-end",
        }}
        onMouseDown={handleResizeMouseDownRB}
        onTouchStart={handleResizeTouchStartRB}
      >
        <svg width="18" height="18">
          <polyline points="4,18 18,18 18,4" style={{ fill: "none", stroke: "#888", strokeWidth: 2 }} />
        </svg>
      </div>
      {/* 左下リサイズハンドル */}
      <div
        className="resize-handle"
        style={{
          position: "absolute",
          width: 18,
          height: 18,
          left: 0,
          bottom: 0,
          cursor: "nesw-resize",
          background: "rgba(255,255,255,0.7)",
          borderRadius: "0 0 0 8px",
          zIndex: 10,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "flex-start",
        }}
        onMouseDown={handleResizeMouseDownLB}
        onTouchStart={handleResizeTouchStartLB}
      >
        <svg width="18" height="18">
          <polyline points="14,18 0,18 0,4" style={{ fill: "none", stroke: "#888", strokeWidth: 2 }} />
        </svg>
      </div>
    </div>
  );
}