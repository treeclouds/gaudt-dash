import { 
  LayerSchema, 
  LayerGroupSchema 
} from "@/types/schema";
import { z } from "zod";

export type Layer = z.infer<typeof LayerSchema>;
export type LayerGroup = z.infer<typeof LayerGroupSchema>;