import { useState, useEffect } from "react";
import L, { DivIcon } from "leaflet";
import { Marker } from "react-leaflet";
import { useMakerStore } from "@/store/useMakerStore";
import { useTranslations} from 'next-intl';
import { getCogPoint } from "./titiler-layer"; 
// import { LAYERS } from "./layer-func";
import { getS3BucketUrl } from "@/utils/amplifyClient";
import { useLayerStore } from "@/store/useLayerStore";
import { useMapEvent } from "react-leaflet";

export const SelectLayer = () => {
  const t = useTranslations('Map');
  const [contextIdx, setContextIdx] = useState<number | null>(null);
  const [contextMenuPos, setContextMenuPos] = useState<{ x: number; y: number } | null>(null);
  const markerPositions = useMakerStore((state) => state.markerPositions);
  const selectedMarkerIdx = useMakerStore((state) => state.selectedMarkerIdx);
  const setSelectedMarkerIdx = useMakerStore((state) => state.setSelectedMarkerIdx);
  const setMarkerPositions = useMakerStore((state) => state.setMarkerPositions);
  const [cogURLs, setCogURLs] = useState<string[]>([]);
  const islayerMasked = useLayerStore((state) => state.islayerMasked);
  const layers = useLayerStore((state) => state.layers);

  // 右クリックでマーカー削除メニュー
  const handleMarkerContextMenu = (e: React.MouseEvent, idx: number) => {
    e.preventDefault();
    setContextIdx(idx);
    setContextMenuPos({ x: e.clientX, y: e.clientY });
  };

  const handleDeleteMarker = () => {
    if (contextIdx !== null) {
      setMarkerPositions(markerPositions.filter((_, i) => i !== contextIdx));
      setContextIdx(null);
      setContextMenuPos(null);
      setSelectedMarkerIdx(null);
    }
  };

  const handleCloseMenu = () => {
    setContextIdx(null);
    setContextMenuPos(null);
  };

  const loadEntries = async (idxs: number[]) => {
    if (!layers || layers.length === 0) return [];
    const bucketName = getS3BucketUrl();
    const entries = await Promise.all(
      idxs.map(async (idx) => {
        const layer = layers[idx];
        const cogPath = islayerMasked ? layer.maskRasterPath : layer.rasterPath;
        const cogFullPath = `${bucketName}/${cogPath}`;

        return [idx, cogFullPath] as [number, string];
      })
    );
    return entries;
  };

  useEffect(() => {
    if (!layers || layers.length === 0) return;
    // 初期表示時に全レイヤーのURLを取得
    (async () => {
      const entries = await loadEntries([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]);
      const newMap: string[] = [];
      entries.forEach(([idx, url]) => { newMap[idx] = url; });
      setCogURLs(newMap);
    })();
  }, [layers]);

  useMapEvent('click', async e => {
    if (contextMenuPos) return;
    const [lon, lat] = [e.latlng.lng, e.latlng.lat];
    let vals: number[][] | null = null;
    vals = await Promise.all(
      cogURLs.map(async (url) => {
        const res = await getCogPoint(lon, lat, url);
        if (!res || !res.values) return [];
        return res.values as Promise<number[]>;
      }),
    );

    console.log(vals);

    if (vals.every(v => v.length === 0)) { return; }
    if (vals.every(v => v[0] === null)) { return; }

    const newMarkers = [
      ...markerPositions,
      { lat, lon, values: vals.map((v: number[]) => v[0]) }
    ];
    setMarkerPositions(newMarkers);
    setSelectedMarkerIdx(newMarkers.length - 1);
  });


  function createPinIcon(idx: number, selected: boolean): DivIcon {
    const color = selected ? "#e53935" : "#1976d2";   // 赤 or 青
    return L.divIcon({
      html: `<div class="pin" style="--pin-color:${color}">
              <span>${idx + 1}</span>
            </div>`,
      className: "",
      iconSize:   [32, 42],
      iconAnchor: [16, 42],
      popupAnchor:[0,  -42],
    });
  }

  return (
    <>
      {markerPositions.map((info, idx) => (
        <Marker
          key={idx}
          position={[info.lat, info.lon]}
          zIndexOffset={1000}
          eventHandlers={{
            contextmenu: (e) => handleMarkerContextMenu(e.originalEvent as unknown as React.MouseEvent, idx),
            click: () => setSelectedMarkerIdx(selectedMarkerIdx === idx ? null : idx),
          }}
          // 番号付きのDivIconを使用
          icon={createPinIcon(idx, selectedMarkerIdx === idx)}
        >
        </Marker>
      ))}
      {/* 簡易右クリックメニュー */}
      {contextMenuPos && (
        <div
          style={{
            position: "fixed",
            top: contextMenuPos.y,
            left: contextMenuPos.x,
            background: "#fff",
            border: "1px solid #ccc",
            borderRadius: 4,
            zIndex: 2000,
            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
            padding: "4px 12px",
            cursor: "pointer",
            userSelect: "none",
          }}
          onMouseDown={e => e.stopPropagation()}
          onClick={e => {
            e.stopPropagation();
            handleDeleteMarker();
          }}
          onContextMenu={e => { e.preventDefault(); handleCloseMenu(); }}
          onMouseLeave={handleCloseMenu}
        >
          {t('removeSite')}
        </div>
      )}
    </>
  );

}

