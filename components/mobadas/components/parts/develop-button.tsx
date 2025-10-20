import React, { useState } from 'react';
import { 
  Box, 
  Stack, 
  Switch, 
  FormControlLabel, 
  FormControl, 
  Select, 
  MenuItem, 
  InputLabel, 
  SelectChangeEvent 
} from '@mui/material';
import IconButton from '@mui/material/IconButton';
import DeveloperModeIcon from '@mui/icons-material/DeveloperMode';
import { ThemeSelector } from '../ThemeSelector';
import { useAppModeStore } from "@/store/useAppModeStore";
import { useLayerStore } from "@/store/useLayerStore";
import { useMakerStore } from "@/store/useMakerStore";

const DevelopButton: React.FC = () => {
  const [open, setOpen] = useState(false);
  const isAdvanced = useAppModeStore((state) => state.isAdvanced);
  const setIsAdvanced = useAppModeStore((state) => state.setIsAdvanced);
  const handleToggle = () => setOpen((prev) => !prev);

  const [layerName, setLayerName] = useState("layers1");
  const setLayers = useLayerStore((state) => state.setLayers);
  const setMarkerPositions = useMakerStore((state) => state.setMarkerPositions);
  const setSelectedMarkerIdx = useMakerStore((state) => state.setSelectedMarkerIdx);
  const setVisibleIdxs = useLayerStore((state) => state.setVisibleIdxs);
  const setLayerSettings = useLayerStore((state) => state.setLayerSettings);
  const setLastChangedLayerIdx = useLayerStore((state) => state.setLastChangedLayerIdx);

  const handleLayerChange = (event: SelectChangeEvent) => {
    setLayerName(event.target.value);
    setMarkerPositions([]);
    setSelectedMarkerIdx(null);
    setVisibleIdxs([]);
    setLayerSettings([]);
    setLastChangedLayerIdx(null);
    setLayers(`cogs/${event.target.value}.json`);
  };

  return (
    <Box position="relative" display="inline-block">
      <IconButton onClick={handleToggle} color="inherit" sx={{ color: (theme) => theme.palette.primary.dark }}>
        <DeveloperModeIcon />
      </IconButton>
      {open && (
        <Box position="absolute" top={40} right={0} zIndex={10} 
          sx={{p:2,backgroundColor: 'primary.dark', boxShadow: 3, borderRadius: 1}}
        >
          <Stack spacing={3} width="100%">
            <FormControlLabel
              control={
              <Switch
                checked={isAdvanced}
                onChange={(e) => setIsAdvanced(e.target.checked)}
                color="secondary"
              />
              }
              label="Advanced Mode"
            />
            <ThemeSelector />

            <FormControl sx={{ width: 200, height: 20, px: 1, opacity: 1.0,zIndex: 1500 }} size="small">
              <InputLabel id="layer-select-label">layer</InputLabel>
              <Select
                value={layerName}
                onChange={handleLayerChange}
                inputProps={{ 'aria-label': 'Mode Selector' }}
                size="small"
                label="layer"
                sx={{ height: 30, opacity: 1.0, backgroundColor: 'primary.default' }}
              >
                <MenuItem value="layers1">Layers 1</MenuItem>
                <MenuItem value="layers2">Layers 2</MenuItem>
                <MenuItem value="layers3">Layers 3</MenuItem>
              </Select>
          </FormControl>

          </Stack>
        </Box>
      )}
    </Box>
  );
};

export default DevelopButton;