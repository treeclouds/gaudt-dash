"use client";

import React, { useEffect, useState } from "react";
import {
  Box,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Stack,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Slider,
  MenuItem,
  Switch,
} from "@mui/material";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import OpacityIcon from "@mui/icons-material/Opacity";
// import { LAYERS, LayerGroups } from "./layer-func";
import { Layer, LayerGroup } from "@/types/type";
import ColorLegend from "@/components/parts/colormap-legend";
import { useLayerStore } from "@/store/useLayerStore";
import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";

export default function LayerSelector() {
  const t = useTranslations("LayerSelection");
  const locale = useLocale() as "ja" | "en";

  const visibleIdxs = useLayerStore((state) => state.visibleIdxs);
  const setVisibleIdxs = useLayerStore((state) => state.setVisibleIdxs);
  const layerSettings = useLayerStore((state) => state.layerSettings);
  const setLayerSettings = useLayerStore((state) => state.setLayerSettings);
  const setLastChangedLayerIdx = useLayerStore(
    (state) => state.setLastChangedLayerIdx
  );
  const islayerMasked = useLayerStore((state) => state.islayerMasked);
  const setIsLayerMasked = useLayerStore((state) => state.setIsLayerMasked);
  const layers = useLayerStore((state) => state.layers);
  const layerGroups = useLayerStore((state) => state.layerGroups);

  console.log("LayerSelector render", {
    visibleIdxs,
    layerSettings,
    islayerMasked,
    layers,
    layerGroups,
  });

  // グループごとにレイヤーを分類

  type Groups = {
    [type: string]: {
      name: string;
      label: { ja: string; en: string };
      layers: Layer[];
    };
  };

  const [groups, setGroups] = useState<Groups>({});
  console.log("groups", groups);
  useEffect(() => {
    if (!layers || !layerGroups) return;
    const newGroups: Groups = {};
    for (const group of layerGroups as LayerGroup[]) {
      newGroups[group.name] = {
        ...group,
        layers: [],
      };
    }

    for (const layer of layers as Layer[]) {
      if (newGroups[layer.group]) {
        newGroups[layer.group].layers.push(layer);
      }
    }
    setGroups(newGroups);
  }, [layerGroups, layers]);

  // カラーマップの選択肢
  // Rio-tilerで使えてcolormapでも表示できるもの
  // https://cogeotiff.github.io/rio-tiler/colormap/
  // https://github.com/bpostlethwaite/colormap#readme
  const colorMaps = [
    "jet",
    "hsv",
    "hot",
    "spring",
    "summer",
    "autumn",
    "winter",
    "rainbow",
    "viridis",
    "inferno",
    "plasma",
  ];

  const handleChange =
    (layerValue: number) => (event: React.ChangeEvent<HTMLInputElement>) => {
      if (event.target.checked) {
        setVisibleIdxs([...visibleIdxs, layerValue]);
      } else {
        setVisibleIdxs(visibleIdxs.filter((v) => v !== layerValue));
      }
    };

  // スライダー・セレクトの変更
  const handleSliderChange =
    (layerValue: number) => (_: Event, value: number | number[]) => {
      setLayerSettings((prev) => ({
        ...prev,
        [layerValue]: { ...prev[layerValue], opacity: value as number },
      }));

      setLastChangedLayerIdx(layerValue); // 変更インデックスを記録
    };

  const handleSelectChange =
    (layerValue: number) => (event: SelectChangeEvent<string>) => {
      setLayerSettings((prev) => ({
        ...prev,
        [layerValue]: {
          ...prev[layerValue],
          colorMap: event.target.value as string,
        },
      }));
      setLastChangedLayerIdx(layerValue); // 変更インデックスを記録
    };

  return (
    <Box
      sx={{
        padding: 1,
        overflowY: "auto",
      }}
    >
      {/* 20m等深線マスクのスイッチ */}
      <Stack
        direction="row"
        alignItems="center"
        spacing={1}
        sx={{ mb: 1, pl: 1 }}
      >
        <Typography variant="body2">{t("isobathMask")}</Typography>
        <Switch
          checked={islayerMasked}
          onChange={(e) => setIsLayerMasked(e.target.checked)}
          size="small"
        />
      </Stack>
      {Object.entries(groups).map(([groupName, group]) => (
        <Accordion
          key={groupName}
          defaultExpanded
          sx={{
            marginBlock: 0,
            padding: 0,
            overflowY: "auto",
          }}
          disableGutters
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            sx={{
              bgcolor: "primary.light",
              color: "primary.contrastText",
              px: 1.5,
              py: 0.5,
              borderRadius: 1,
              minHeight: 0,
              "& .MuiAccordionSummary-content": {
                margin: 0,
              },
            }}
          >
            <Typography>{group.label[locale]}</Typography>
          </AccordionSummary>
          <AccordionDetails
            sx={{
              py: 0.5,
              bgcolor: "background.paper",
            }}
          >
            <FormGroup>
              {group.layers.map((layer) => {
                const checked = visibleIdxs.includes(layer.value);
                return (
                  <Box key={layer.value} sx={{ mb: 1 }}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={checked}
                          onChange={handleChange(layer.value)}
                          sx={{ py: 0.3 }}
                        />
                      }
                      label={layer.label[locale]}
                      sx={{
                        minHeight: 20,
                        "& .MuiFormControlLabel-label": {
                          fontSize: 15,
                        },
                      }}
                    />
                    {/* レイヤーが選択されたら表示する */}
                    {checked && (
                      <Stack
                        spacing={0}
                        alignItems="flex-start"
                        sx={{ pl: 2, mt: 0 }}
                      >
                        {/* 不透明度 */}
                        <Stack direction="row" alignItems="center" spacing={0}>
                          <OpacityIcon
                            fontSize="small"
                            sx={{ color: "action.active" }}
                          />
                          <Slider
                            size="small"
                            min={0}
                            max={1.0}
                            step={0.1}
                            marks
                            value={layerSettings[layer.value]?.opacity ?? 0.7}
                            onChange={handleSliderChange(layer.value)}
                            sx={{ width: 150 }}
                          />
                          <Typography
                            variant="body2"
                            sx={{ minWidth: 28, textAlign: "right" }}
                          >
                            {(
                              layerSettings[layer.value]?.opacity ?? 0.7
                            ).toFixed(1)}
                          </Typography>
                        </Stack>
                        {/* カラー選択 */}
                        <Box sx={{ minWidth: 100 }}>
                          <Stack alignItems="flex-start" spacing={0}>
                            <Select
                              size="small"
                              value={
                                layerSettings[layer.value]?.colorMap ?? "jet"
                              }
                              onChange={handleSelectChange(layer.value)}
                              sx={{ minWidth: 80, height: 30 }}
                              renderValue={(selected) => (
                                <ColorLegend
                                  colormapName={selected as string}
                                  nshades={40}
                                  width={170}
                                  height={20}
                                />
                              )}
                            >
                              {colorMaps.map((c) => (
                                <MenuItem key={c} value={c}>
                                  <ColorLegend
                                    colormapName={c}
                                    nshades={40}
                                    width={120}
                                    height={20}
                                  />
                                </MenuItem>
                              ))}
                            </Select>

                            {/* min max */}
                            <Stack
                              direction="row"
                              alignItems="center"
                              spacing={0}
                              width={170}
                            >
                              <Typography
                                variant="body2"
                                sx={{
                                  color: "text.secondary",
                                  pl: 2,
                                }}
                              >
                                {Number.isInteger(layer.min)
                                  ? layer.min
                                  : Number(layer.min).toFixed(3)}
                              </Typography>

                              <Typography
                                variant="body2"
                                sx={{
                                  flexGrow: 1,
                                  textAlign: "center",
                                  color: "text.secondary",
                                }}
                              >
                                〜
                              </Typography>

                              <Typography
                                variant="body2"
                                sx={{
                                  color: "text.secondary",
                                  position: "absolute",
                                  left: 210,
                                }}
                              >
                                {Number.isInteger(layer.max)
                                  ? layer.max
                                  : Number(layer.max).toFixed(3)}
                              </Typography>
                            </Stack>
                          </Stack>
                        </Box>
                      </Stack>
                    )}
                  </Box>
                );
              })}
            </FormGroup>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
}
