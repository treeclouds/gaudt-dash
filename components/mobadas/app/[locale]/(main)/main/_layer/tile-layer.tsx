import { useState, useEffect, useRef } from "react";
// import { LAYERS } from "./layer-func";
import { getS3BucketUrl } from "@/utils/amplifyClient";
import { useLayerStore } from "@/store/useLayerStore";
import TitilerLayer from "./titiler-layer";

export function TileLayerComponent() {
  const visibleIdxs = useLayerStore((state) => state.visibleIdxs);
  const layerSettings = useLayerStore((state) => state.layerSettings);
  const islayerMasked = useLayerStore((state) => state.islayerMasked);
  const [s3UrlMap, setS3UrlMap] = useState<Record<number, string>>({});
  const prevVisibleIdxs = useRef<number[]>([]);
  const layers = useLayerStore((state) => state.layers);

  console.log("TileLayerComponent render", {
    visibleIdxs,
    layerSettings,
    islayerMasked,
    s3UrlMap,
  });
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
    const added = visibleIdxs.filter(
      (idx) => !prevVisibleIdxs.current.includes(idx)
    );
    const removed = prevVisibleIdxs.current.filter(
      (idx) => !visibleIdxs.includes(idx)
    );

    // 削除分を除外
    setS3UrlMap((prev) => {
      const next = { ...prev };
      removed.forEach((idx) => {
        delete next[idx];
      });
      return next;
    });
    // 追加分を取得
    if (added.length > 0) {
      (async () => {
        const entries = await loadEntries(added);
        setS3UrlMap((prev) => {
          const next = { ...prev };
          entries.forEach(([idx, url]) => {
            next[idx] = url;
          });
          return next;
        });
      })();
    }
    prevVisibleIdxs.current = visibleIdxs;
  }, [visibleIdxs]);

  useEffect(() => {
    // visibleIdxsのレイヤーをurlを変更して読み込み直す
    (async () => {
      const entries = await loadEntries(visibleIdxs);
      const newMap: Record<number, string> = {};
      entries.forEach(([idx, url]) => {
        newMap[idx] = url;
      });
      setS3UrlMap(newMap);
      prevVisibleIdxs.current = [...visibleIdxs];
    })();
  }, [islayerMasked]);

  return (
    <>
      {visibleIdxs.map((idx, i) =>
        s3UrlMap[idx] ? (
          <TitilerLayer
            key={idx}
            params={{
              url: s3UrlMap[idx],
              rescale: `${layers?.[idx]?.min ?? 0},${layers?.[idx]?.max ?? 1}`,
              colormap_name: layerSettings[idx]?.colorMap ?? "jet",
              nodata: "nan",
            }}
            opacity={layerSettings[idx]?.opacity ?? 0.7}
          />
        ) : null
      )}
    </>
  );
}
