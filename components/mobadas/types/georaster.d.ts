declare module 'georaster' {
  interface GeoRaster {
    noDataValue: number | null;
    numberOfRasters: number;
    pixelHeight: number;
    pixelWidth: number;
    projection: number | string;
    rasterType: string;
    sourceType: string;
    height: number;
    width: number;
    xmin: number;
    xmax: number;
    ymin: number;
    ymax: number;
    values?: number[][][];
    getValues?: (options?: any) => Promise<number[][][]>;
    toCanvas?: (options?: any) => HTMLCanvasElement;
    toCanvas?: (options?: any) => HTMLCanvasElement;
    mins?: number[];
    maxs?: number[];
    ranges?: number[];
  }

  export default function parseGeoraster(data: ArrayBuffer): Promise<GeoRaster>;
}
