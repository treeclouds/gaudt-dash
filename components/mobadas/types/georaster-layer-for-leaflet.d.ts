declare module 'georaster-layer-for-leaflet' {
  import * as L from 'leaflet';
  import { GeoRaster } from 'georaster';

  interface GeoRasterLayerOptions extends L.GridLayerOptions {
    georaster: GeoRaster;
    resolution?: number;
    pixelValuesToColorFn?: (values: number[]) => string | null;
    debugLevel?: number;
    mask?: any;
    mask_srs?: string | number;
    mask_strategy?: 'inside' | 'outside';
    resampleMethod?: 'nearest' | 'bilinear';
  }

  class GeoRasterLayer extends L.GridLayer {
    constructor(options: GeoRasterLayerOptions);
    getBounds(): L.LatLngBounds;
    getColor(values: number[]): string | undefined;
    updateColors(
      pixelValuesToColorFn: (values: number[]) => string | null,
      options?: { debugLevel?: number }
    ): this;
  }

  export default GeoRasterLayer;
}
