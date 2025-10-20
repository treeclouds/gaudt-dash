import { z } from "zod";

export const LayerSchema = z.object({
  value: z.number(),
  label: z.object({
    ja: z.string(),
    en: z.string(),
  }),
  shortLabel: z.string(),
  shortLabel2: z.string(),
  group: z.string(),
  rasterPath: z.string(),
  maskRasterPath: z.string(),
  min: z.number(),
  max: z.number(),
});

export const LayersSchema = z.array(LayerSchema);

export const LayerGroupSchema = z.object({
  name: z.string(),
  label: z.object({
    ja: z.string(),
    en: z.string(),
  }),
});

export const LayerGroupsSchema = z.array(LayerGroupSchema);
