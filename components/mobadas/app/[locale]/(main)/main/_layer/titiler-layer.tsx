import { useEffect, useRef } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";
import { SignatureV4 } from "@aws-sdk/signature-v4";
import { Sha256 } from "@aws-crypto/sha256-browser";
import { fetchAuthSession } from "aws-amplify/auth";
import { HttpRequest } from "@aws-sdk/protocol-http";
import { formatUrl } from "@aws-sdk/util-format-url";
import deepEqual from "fast-deep-equal";

const titiler = "https://0xwevsiuo5.execute-api.ap-southeast-1.amazonaws.com/";
const cogTile = "/cog/tiles/WebMercatorQuad/{z}/{x}/{y}.png";

// ---- 署名器を 1 度だけ生成して使い回す -----------------
const signer = new SignatureV4({
  service: "execute-api",
  region: "ap-northeast-1",
  credentials: async () => {
    const { credentials } = await fetchAuthSession(); // Cognito 一時クレデンシャル
    if (!credentials) {
      throw new Error("Failed to fetch credentials");
    }
    return {
      accessKeyId: credentials.accessKeyId,
      secretAccessKey: credentials.secretAccessKey,
      sessionToken: credentials.sessionToken,
    };
  },
  sha256: Sha256,
});

const toQuery = (searchParams: URLSearchParams) => {
  const q: Record<string, string | string[]> = {};
  for (const [k, v] of searchParams) {
    if (q[k] === undefined) q[k] = v;
    else if (Array.isArray(q[k])) (q[k] as string[]).push(v);
    else q[k] = [q[k] as string, v];
  }
  return q;
};

async function presign(raw: string, ttl = 60): Promise<string> {
  const u = new URL(raw);
  const req = new HttpRequest({
    protocol: u.protocol.replace(":", ""), // "https" | "http"
    hostname: u.hostname,
    path: u.pathname || "/", // "/cog/tiles/…"
    query: toQuery(u.searchParams), // Record<string, …>
    method: "GET",
    headers: { host: u.hostname },
  });

  const signed = await signer.presign(req, { expiresIn: ttl });
  return formatUrl(signed); // 完全 URL で返す
}

// ---- Leaflet カスタムレイヤ -----------------------------
export interface TitilerParams {
  /** 必須: COG の URL */
  url: string;
  /** 任意: 追加パラメータ */
  [key: string]: string | number | undefined;
}

interface LayerOpts extends L.TileLayerOptions {
  titiler: TitilerParams;
}

export class SignedCogTileLayer extends L.TileLayer {
  options: LayerOpts;
  protected _url!: string;

  constructor(baseUrl: string, opts: LayerOpts) {
    super(baseUrl, opts);
  }

  /** {z}/{x}/{y} を埋め → 追加クエリ付与 */
  override getTileUrl(coords: L.Coords): string {
    const { z, x, y } = coords;

    const path = this._url
      .replace("{z}", String(z))
      .replace("{x}", String(x))
      .replace("{y}", String(y));

    /* --- ここでクエリを全部まとめる --- */
    const qs = new URLSearchParams();
    Object.entries(this.options.titiler).forEach(([k, v]) => {
      if (v !== undefined) qs.append(k, String(v));
    });

    return `${path}?${qs.toString()}`;
  }

  /** 同期戻り値 → Leaflet 型を満たす */
  override createTile(
    coords: L.Coords,
    done: L.DoneCallback
  ): HTMLImageElement {
    const img = L.DomUtil.create("img") as HTMLImageElement;
    L.DomEvent.on(img, "load", () => done(undefined, img));
    L.DomEvent.on(img, "error", () => done(new Error("Tile load error"), img));
    presign(this.getTileUrl(coords))
      .then((url) => (img.src = url))
      .catch((err) => done(err as Error, img));

    return img;
  }

  /** Titiler 用クエリを丸ごと差し替えて再描画する */
  setTitilerParams(p: TitilerParams) {
    this.options.titiler = p; // 内部オプションを書き換え
    this.redraw(); // Leaflet が古いタイルを張り替える
  }

  /* opacity を外に公開するラッパー */
  setLayerOpacity(o: number) {
    this.setOpacity(o); // ← L.TileLayer 標準メソッド
  }
}

/**
 * 指定した経度・緯度（EPSG:4326）で COG の値を取得する。
 * @param lon    経度（小数）
 * @param lat    緯度（小数）
 * @param cogUrl COG ファイルの URL (s3:// でも https:// でも可)
 * @param extra  bidx, resampling など Titiler /point エンドポイントが
 *               受け付ける追加クエリを必要に応じて渡す
 * @returns      Titiler が返す JSON (例: { value: 128, coord: […] })
 */
export const getCogPoint = async (
  lon: number,
  lat: number,
  cogUrl: string,
  extra: Record<string, string | number> = {}
) => {
  const base = titiler + `/cog/point/${lon},${lat}`;

  // クエリストリング (url=…, bidx=…, など)
  const qs = new URLSearchParams();
  qs.append("url", cogUrl);
  Object.entries(extra).forEach(([k, v]) => qs.append(k, String(v)));

  // プリサイン (上で定義した presign を再利用)
  const signedUrl = await presign(`${base}?${qs.toString()}`);

  const res = await fetch(signedUrl);
  if (!res.ok) {
    // throw new Error(`Titiler point API error: ${res.status} ${res.statusText}`);
    return null; // エラー時は null を返す
  }
  return res.json(); // { value, coord, ... }
};

export default function TitilerLayer({
  params,
  opacity,
}: {
  params: TitilerParams;
  opacity: number;
}) {
  const map = useMap();
  const layerRef = useRef<SignedCogTileLayer>();

  useEffect(() => {
    if (!layerRef.current) {
      layerRef.current = new SignedCogTileLayer(titiler + cogTile, {
        titiler: params,
        opacity,
      });
      layerRef.current.setZIndex(1000);
      map.addLayer(layerRef.current);
    }
    return () => {
      map.removeLayer(layerRef.current!);
    };
  }, [map]);

  const prevParams = useRef<TitilerParams>(params);
  const prevOpacity = useRef<number>(opacity);

  /* propsが変わったらsetter + redraw */
  useEffect(() => {
    if (!deepEqual(prevParams.current, params)) {
      layerRef.current?.setTitilerParams(params);
      prevParams.current = params;
    }
  }, [params]);

  /* opacityが変わったとき */
  useEffect(() => {
    if (prevOpacity.current !== opacity) {
      layerRef.current?.setLayerOpacity(opacity);
      prevOpacity.current = opacity;
    }
  }, [opacity]);

  return null;
}
