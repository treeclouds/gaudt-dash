"use client";

import { useState, useEffect } from "react";
import { Box } from "@mui/material";
import "react-resizable/css/styles.css";
import MapWrapper from "./_map/map-wrapper";
import LayerSelector from "./_layer/layer-selector";
import BottomPanel from "./_panels/bottom-panel";
import RadarChart from "./_graph/radar-chart";
import SemiCircleChart from "./_graph/semicircle-chart";
import BottomResizablePanel from "@/components/panels/bottom-resizable-panel";
import { appBarHeight } from "@/components/appbar/app-bar";
import { LoadingPage } from "@/components/loading";
import MovablePanel from "@/components/panels/movable-panel";
import LeftAppearingPanel from "@/components/panels/left-appearing-panel";
import TopAppearingPanel from "@/components/panels/top-appearing-panel";
import HoveringButton from "@/components/panels/hovering-button";
import PointData from "./_pointdata/point-data";
import { usePointStore } from "@/store/usePointStore";
import { useLayerStore } from "@/store/useLayerStore";
import { useMakerStore } from "@/store/useMakerStore";
import { useTranslations } from "next-intl";

const leftW = "350px";
const rightW = "350px";

export default function Page() {
  /* ===== 画面 ========================================================= */
  const t = useTranslations("Top");

  // ウィンドウの高さ
  const [windowHeight, setWindowHeight] = useState(0);

  // 表示/非表示ボタンの高さ
  const itemOpenButtonHeight = 40;

  // 左側のレイヤー選択パネルの表示
  const [openLayerSelector, setOpenLayerSelector] = useState(true);

  // レイダーチャート
  const heightRadar = 350;
  const [openRadar, setOpenRadar] = useState(true);

  // 半円グラフ
  const heightSemiCircle = 270;
  const [openSemiCircle, setOpenSemiCircle] = useState(true);

  // 下部パネルの高さ
  const [bottomHeight, setBottomHeight] = useState(450);

  // 現在の右側のパネルの合計の高さ
  const currentRightH =
    openRadar && openSemiCircle
      ? parseInt(appBarHeight) +
        heightSemiCircle +
        heightRadar +
        itemOpenButtonHeight * 2
      : openRadar
        ? parseInt(appBarHeight) + heightRadar + itemOpenButtonHeight * 2
        : openSemiCircle
          ? parseInt(appBarHeight) + heightSemiCircle + itemOpenButtonHeight * 2
          : parseInt(appBarHeight) + itemOpenButtonHeight * 2;

  // 下部パネルのコンテンツ幅(右パネルと被ったときに中身だけ幅を小さくする)
  const bottomPanelContentWidth =
    windowHeight - currentRightH > bottomHeight
      ? "100%"
      : `calc(100% - ${rightW})`;

  // 下部パネルの幅
  const bottomPanelWidth =
    windowHeight - currentRightH > bottomHeight
      ? openLayerSelector
        ? `calc(100% - ${leftW})`
        : "100%"
      : openLayerSelector
        ? `calc(100% - ${leftW})`
        : `calc(100%)`;

  const setLayers = useLayerStore((state) => state.setLayers);

  useEffect(() => {
    // レイヤー情報の取得
    setLayers("cogs/layers1.json");

    // ウィンドウ高さを取得
    const handleResize = () => setWindowHeight(window.innerHeight);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* ===== レイヤー ========================================================= */
  const isLayerLoading = useLayerStore((state) => state.isLayerLoading);

  /* ===== 地点 ========================================================= */
  const markerPositions = useMakerStore((state) => state.markerPositions);
  const selectedMarkerIdx = useMakerStore((state) => state.selectedMarkerIdx);
  const setSelectedMarkerIdx = useMakerStore(
    (state) => state.setSelectedMarkerIdx
  );
  const setMarkerPositions = useMakerStore((state) => state.setMarkerPositions);

  /* ===== 開発 ========================================================= */
  // ポイントデータ関連
  const pointSelected = usePointStore((state) => state.pointSelected);
  const setPointData = usePointStore((state) => state.setPointSelected);

  return (
    <Box
      height={"100%"}
      sx={{
        pointerEvents: isLayerLoading ? "none" : "auto",
        userSelect: isLayerLoading ? "none" : "auto",
      }}
    >
      {/* 地図 */}
      <MapWrapper />

      {/* レイヤー選択 */}
      <LeftAppearingPanel
        buttonHeight={itemOpenButtonHeight}
        label={t("layerSelection.title")}
        open={openLayerSelector}
        setOpen={setOpenLayerSelector}
        top={appBarHeight}
        left={0}
        width={leftW}
      >
        <LayerSelector />
      </LeftAppearingPanel>

      {/* 半円グラフ */}
      <TopAppearingPanel
        buttonHeight={itemOpenButtonHeight}
        label={t("SemiCircleChart.label")}
        open={openSemiCircle}
        setOpen={setOpenSemiCircle}
        topButton={appBarHeight}
        topPanel={parseInt(appBarHeight) + itemOpenButtonHeight}
        right={0}
        width={rightW}
        height={heightSemiCircle}
        zIndexButton={1102}
        zIndexPanel={1101}
      >
        <SemiCircleChart
          markerPositions={markerPositions}
          selectedMarkerIdx={selectedMarkerIdx}
        />
      </TopAppearingPanel>

      {/* レーダーチャート */}
      <TopAppearingPanel
        buttonHeight={itemOpenButtonHeight}
        label={t("RadarChart.label")}
        open={openRadar}
        setOpen={setOpenRadar}
        topButton={
          openSemiCircle
            ? parseInt(appBarHeight) + itemOpenButtonHeight + heightSemiCircle
            : parseInt(appBarHeight) + itemOpenButtonHeight
        }
        topPanel={
          openSemiCircle
            ? parseInt(appBarHeight) +
              itemOpenButtonHeight * 2 +
              heightSemiCircle
            : parseInt(appBarHeight) + itemOpenButtonHeight * 2
        }
        right={0}
        width={rightW}
        height={heightRadar}
        zIndexButton={1103}
        zIndexPanel={1100}
      >
        <RadarChart
          markerPositions={markerPositions}
          selectedMarkerIdx={selectedMarkerIdx}
        />
      </TopAppearingPanel>

      {/* 下部パネル */}
      <BottomResizablePanel
        width={bottomPanelWidth}
        height={bottomHeight}
        setHeight={setBottomHeight}
        left={openLayerSelector ? leftW : 0}
        contentWidth={bottomPanelContentWidth}
      >
        <BottomPanel
          markerPositions={markerPositions}
          selectedMarkerIdx={selectedMarkerIdx}
          setSelectedMarkerIdx={setSelectedMarkerIdx}
          width={bottomPanelContentWidth}
        />
      </BottomResizablePanel>

      {/* 選択地点のクリアボタン */}
      {markerPositions.length > 0 && (
        <HoveringButton
          label={t("clearSelection")}
          top="51px"
          left="50%"
          transform="translateX(-50%)"
          onClick={() => {
            setSelectedMarkerIdx(null);
            setMarkerPositions([]);
          }}
        />
      )}

      {/* ポイントデータ */}
      <MovablePanel
        open={Boolean(pointSelected)}
        onClose={() => setPointData(null)}
        left={openLayerSelector ? leftW : 200}
      >
        <PointData />
      </MovablePanel>

      {/* レイヤー読み込み中のローディング */}
      {isLayerLoading ? (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 2000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "auto",
            background: "rgba(255,255,255,0.5)",
          }}
        >
          <LoadingPage color="primary" />
        </div>
      ) : null}
    </Box>
  );
}
