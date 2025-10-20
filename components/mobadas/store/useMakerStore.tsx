import { create } from 'zustand';

export type MarkerInfo = {
  lat: number;
  lon: number;
  values: number[];
};

type MarkerState = {
  markerPositions: MarkerInfo[];
  setMarkerPositions: (positions: MarkerInfo[]) => void;
  selectedMarkerIdx: number | null;
  setSelectedMarkerIdx: (idx: number | null) => void;
};

export const useMakerStore = create<MarkerState>((set) => ({
  markerPositions: [],
  setMarkerPositions: (positions) => set({ markerPositions: positions }),
  selectedMarkerIdx: null,
  setSelectedMarkerIdx: (idx) => set({ selectedMarkerIdx: idx }),
}));