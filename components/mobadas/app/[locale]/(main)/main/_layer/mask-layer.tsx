import { useEffect, useState } from 'react';
import { LatLngExpression } from 'leaflet';
import {　Polygon as RLPolygon,　LayersControl } from 'react-leaflet';
import { FeatureCollection, Polygon, MultiPolygon } from 'geojson';
import { fetchS3Url } from "@/utils/amplifyClient";

// GeoJSON → Leaflet の [lat,lon] へ転置
const toLatLng = ([lon, lat]: number[]) => [lat, lon] as LatLngExpression;

// 簡易符号付き面積：+ なら時計回り、− なら反時計回り
const signedArea = (ring: number[][]) =>
  ring.reduce((s, p, i) => {
    const q = ring[(i + 1) % ring.length];
    return s + (q[0] - p[0]) * (q[1] + p[1]);
  }, 0);

// リング向きが外枠と同じなら反転
const reorient = (ring: number[][], outerCW: boolean) =>
  (signedArea(ring) > 0) === outerCW ? [...ring].reverse() : ring;

/** FeatureCollection から『穴』だけを全部抜き出し LatLng[][] で返す */
function extractHoles(
  fc: FeatureCollection<Polygon | MultiPolygon>,
): LatLngExpression[][] {
  const holes: LatLngExpression[][] = [];

  fc.features.forEach((f) => {
    if (f.geometry.type === 'Polygon') {
      holes.push(
        reorient(f.geometry.coordinates[0], false).map(toLatLng),
      );
    } else {
      // MultiPolygon: [[[ring...],[hole...]], [[ring...], ...], ...]
      f.geometry.coordinates.forEach((poly) =>
        holes.push(reorient(poly[0], false).map(toLatLng)),
      );
    }
  });

  return holes;
}

export const WORLD_RING: LatLngExpression[] = [
  [-90, -180], // 左下
  [-90, 180],
  [90, 180],
  [90, -180],
]; 

export default function MaskedMap() {
  const [rings, setRings] = useState<LatLngExpression[][] | null>(null);

  /** GeoJSON を fetch → 最初の Polygon 座標を“穴”として取り出す */
  useEffect(() => {
    const getData = async () => {
      const url = await fetchS3Url('geojsons/depth20_v2_polygon.geojson');
      if (!url) {
        console.error("Failed to fetch S3 URL for depth20_v2_polygon.geojson");
        return;
      }
      fetch(url)
          .then((r) => r.json())
          .then((json: FeatureCollection<Polygon | MultiPolygon>) =>
            setRings([WORLD_RING, ...extractHoles(json)]),
          )
          .catch(console.error);
    };
    getData();
  }, []);

  return (
    <>
      {/* --- 境界線 --- */}
      <LayersControl.Overlay name="20m等深線">
        {rings && (
          <RLPolygon
            positions={rings.slice(1)}
            pathOptions={{ color: '#FF4081', weight: 2, fill: false }}
          />
        )}
      </LayersControl.Overlay>

      {/* ===== マスク ===== */}
      <LayersControl.Overlay name="20m等深線マスク">
        {rings && (
          <RLPolygon
            positions={rings}
            pathOptions={{
              fillColor: 'black',
              fillOpacity: 0.90,
              stroke: false,
              fillRule: 'evenodd',
            }}
          />
        )}
      </LayersControl.Overlay>
    </>
  );
}
