import { useEffect, useMemo, useRef, useState } from 'react';
import { Stack, Typography, Box, Chip } from "@mui/material";
import { useTheme, alpha } from '@mui/material/styles';
// import { LAYERS } from "../_layer/layer-func";
import { useLayerStore } from "@/store/useLayerStore";
import { MarkerInfo } from "@/store/useMakerStore";
import { Bar } from 'react-chartjs-2';
import { useTranslations} from 'next-intl';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement, Tooltip, Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

type Props = {
  markerPositions: MarkerInfo[];
  selectedMarkerIdx: number | null;
  setSelectedMarkerIdx: (idx: number | null) => void;
}

const colors = [
  "rgba(25, 124, 223, 0.8)",
  "rgba(255, 99, 132, 0.8)",
  "rgba(54, 162, 235, 0.8)",
  "rgba(255, 206, 86, 0.8)",
  "rgba(75, 192, 192, 0.8)",
  "rgba(153, 102, 255, 0.8)",
  "rgba(255, 159, 64, 0.8)",
  "rgba(201, 203, 207, 0.8)",
]

const barThickness = 20;
const graphWidth = 200;

export default function GroupedBarChart({ markerPositions, selectedMarkerIdx, setSelectedMarkerIdx }: Props) {

  const theme = useTheme();
  const scrollRef = useRef<HTMLDivElement>(null);
  const t = useTranslations('BarChart');

  const layers = useLayerStore((state) => state.layers);
  const [ names, setNames ] = useState<string[]>([]);
  const [ legendData, setLegendData ] = useState<{ label: string; color: string }[]>([]);

  useEffect(() => {
    if (layers) {
      const _names = layers
            .filter(item => item.group === "SI")
            .map(layer => layer.shortLabel)

      const legendData = _names.map((name, idx) => ({
        label: name,
        color: colors[idx],
      }));
      setNames(_names);
      setLegendData(legendData);
    }
  }, [layers]);

  useEffect(() => {
    if (
      scrollRef.current &&
      selectedMarkerIdx !== null &&
      markerPositions.length > 0
    ) {
      const scrollX = graphWidth * selectedMarkerIdx - (scrollRef.current.clientWidth - graphWidth) / 2;
      scrollRef.current.scrollTo({ 
        left: scrollX, 
        behavior: "smooth" 
      });
    }
  }, [selectedMarkerIdx]);

  const barData = useMemo(() => {
    if (markerPositions.length > 0) {

      const transposed = markerPositions[0].values.map((_, idx) =>
        markerPositions.map(pos => pos.values[idx])
        ).slice(7, 15);

      return {
        // markerPositionsの長さ分"地点n"のリストを作成
        labels: markerPositions.map((_, idx) => `${t('site')} ${idx + 1}`),
        datasets: transposed.map((d, index) => ({
          label: names[index],
          data: d,
          backgroundColor: colors[index],
          categoryPercentage: 0.8,
          barPercentage: 1, 
          barThickness: barThickness
        }))
      }
    } else {
    return {
      labels: [""],
      datasets: []
      }
    }

  }, [markerPositions])

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
        position: 'top' as 'top',
        align: 'start' as 'start',
        labels: {
          boxWidth: 14,
          boxHeight: 14,
          borderRadius: 0,
        },
      },
    },
    scales: {
      x: { 
        ticks: { display: true }, 
        grid: { display: false } 
      },
      y: { 
        beginAtZero: true, 
        grid: { 
          color: theme.palette.divider
        },
        border: { color: theme.palette.divider },
        ticks:  { color: theme.palette.text.secondary, lineWidth: 1 }
      },
    },
  };


  return (
    <Box 
      sx={{ width: '100%'}}
    >
      {/* 凡例（固定） */}
      <Stack 
        direction="row"
        spacing={1}
        justifyContent="flex-start"
      >
        {legendData.map((item, idx) => (
          <Chip
            size="small"
            key={idx}
            label={item.label}
            sx={{
              backgroundColor: item.color,
              color: 'white',
              fontWeight: 'bold',
            }}
          />
        ))}
      </Stack>

      {/* 横スクロールする Bar chart */}
      <Box 
        sx={{ 
          overflowX: 'auto', width: '100%' 
          }}
        ref={scrollRef}
      >
        <Box sx={{ width: `${markerPositions.length * graphWidth}px`, height: '250px', paddingY: 2 }}>
          <Bar data={barData} options={options}/>


          {markerPositions.length === 0 && (
            <Box
              sx={{
                position: "absolute",
                top: 50,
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
              <Typography variant="h6" color="text.secondary" sx={{ zIndex: 3, opacity: 1 }}>
                {t('notSelected')}
              </Typography>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}