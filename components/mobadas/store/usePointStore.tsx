import { create } from 'zustand';

interface FeatureProps {
  [key: string]: any;
}

export interface PointFeature {
  type: "Feature";
  geometry: {
    type: "Point";
    coordinates: [number, number]; // [lon, lat]
  };
  properties: FeatureProps;
}

type PointState = {
  pointSelected: PointFeature | null;
  setPointSelected: (point: PointFeature | null) => void;
  imageUrls: string[];
  setImageUrls: (urls: string[]) => void; // Optional setter for image URLs
};

export const usePointStore = create<PointState>((set) => ({
  pointSelected: null,
  setPointSelected: (point: PointFeature | null) => set({ pointSelected: point }),
  imageUrls: [],
  setImageUrls: (urls: string[]) => set({ imageUrls: urls }),
}));