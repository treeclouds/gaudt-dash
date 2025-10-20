import { create } from 'zustand';
import { LayerGroupsSchema, LayersSchema } from "@/types/schema";
import { Layer, LayerGroup } from "@/types/type";
import { getLayersJson } from "@/utils/amplifyClient";

interface LayerSetting {
  opacity: number;
  colorMap: string;
}

interface LayerState {
  visibleIdxs: number[];
  setVisibleIdxs: (idxs: number[]) => void;
  layerSettings: LayerSetting[];
  setLayerSettings: (settings: LayerSetting[] | ((prev: LayerSetting[]) => LayerSetting[])) => void;
  lastChangedLayerIdx: number | null;
  setLastChangedLayerIdx: (idx: number | null) => void;
  isLayerLoading: boolean;
  setIsLayerLoading: (loading: boolean) => void;
  islayerMasked: boolean;
  setIsLayerMasked: (masked: boolean) => void;
  layers: Layer[] | null;
  layerGroups: LayerGroup[] | null;
  setLayers: (path: string) => void;
  // setLayerGroups: (path: string) => void;
}

export const useLayerStore = create<LayerState>((set) => ({
  visibleIdxs: [],
  setVisibleIdxs: (idxs) => set({ visibleIdxs: idxs }),
  layerSettings: [],
  setLayerSettings: (settings) =>
    set((state) => ({
      layerSettings:
        typeof settings === 'function'
          ? (settings as (prev: { opacity: number; colorMap: string }[]) => { opacity: number; colorMap: string }[])(state.layerSettings)
          : settings,
    })),
  lastChangedLayerIdx: null,
  setLastChangedLayerIdx: (idx) => set({ lastChangedLayerIdx: idx }),
  isLayerLoading: false,
  setIsLayerLoading: (loading) => set({ isLayerLoading: loading }),
  islayerMasked: false,
  setIsLayerMasked: (masked) => set({ islayerMasked: masked }),
  layers: null,
  layerGroups: null,
  setLayers: async (path) => {
    try {
      const layerJson = await getLayersJson(path);
      const layers = LayersSchema.parse(layerJson["Layers"]);
      const layerGroups = LayerGroupsSchema.parse(layerJson["LayerGroups"]);
      set({ layers });
      set({ layerGroups });
    } catch (error) {
      set({ layers: null });
    } finally {
    }
  },
}));
