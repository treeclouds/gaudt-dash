import { useMemo } from 'react';
import { Radar } from 'react-chartjs-2';
import { Stack, Typography, Box } from "@mui/material";
import { useTheme, alpha } from '@mui/material/styles';
// import { LAYERS } from "../_layer/layer-func";
import { useTranslations} from 'next-intl';
import { MarkerInfo } from "@/store/useMakerStore";
import { useLayerStore } from "@/store/useLayerStore";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';
ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

type Props = {
  markerPositions: MarkerInfo[];
  selectedMarkerIdx: number | null;
}

export default function RadarChart(props: Props) {

  const t = useTranslations('RadarPanel');
  const theme = useTheme();
  const layers = useLayerStore((state) => state.layers);

  const radarData = useMemo(() => {
    if (!layers) {
      return {
        labels: [],
        datasets: [],
      };
    }
    const backgroundColor = alpha(theme.palette.primary.main, 0.5);
    const borderColor = theme.palette.primary.dark;

    return {
      labels: layers
      .filter(item => item.group === "SI")
      .map(layer => layer.shortLabel),
      datasets: [
      {
        data: props.markerPositions.length > 0 && props.selectedMarkerIdx !== null ? 
            props.markerPositions[props.selectedMarkerIdx].values.slice(7, 15) : 
            [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
        backgroundColor,
        borderColor,
        borderWidth: 2,
        fill: true,
      },
      ],
    }
  }, [props.markerPositions, props.selectedMarkerIdx, theme, layers]);

  // optionの定義
  const options = {
    scales: {
      r: {
        grid: {
          color: theme.palette.divider, // グリッド線の色
        },
        angleLines: {
          color: theme.palette.divider, // 放射線（角度線）の色
        },
        pointLabels: {
          color: theme.palette.text.primary, // ラベルの色
        },
        min: 0,
        max: 1.0,
        ticks: {
          stepSize: 0.2,
          callback: function(tickValue: string | number) {
            const num = typeof tickValue === "number" ? tickValue : Number(tickValue);
            return num.toFixed(1);
          },
          // color: theme.palette.text.primary, // 目盛りの色
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  return (
  <Stack sx={{ position: "relative" }}>
    <Radar
      data={radarData}
      options={options}
    />
    {props.selectedMarkerIdx === null && (
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          bgcolor: alpha(theme.palette.background.paper, 0.7),
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 2,
        }}
      >
        <Typography variant="h6" color="text.secondary">
          {t('notSelected')}
        </Typography>
      </Box>
    )}
  </Stack>
  );
};
