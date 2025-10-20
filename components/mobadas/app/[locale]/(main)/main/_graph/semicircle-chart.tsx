import { useMemo, useRef, useEffect } from 'react';
import { useTheme, alpha } from '@mui/material/styles';
import { Doughnut } from 'react-chartjs-2';
import { Box, Stack, Typography } from "@mui/material";
import { MarkerInfo } from "@/store/useMakerStore";
import { useTranslations} from 'next-intl';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Plugin
} from 'chart.js';
ChartJS.register(ArcElement, Tooltip, Legend);

type Props = {
  markerPositions: MarkerInfo[];
  selectedMarkerIdx: number | null;
}

const scaleLabelsPlugin: Plugin<'doughnut'> = {
  id: 'scaleLabels',
  afterDraw: (chart) => {
    const { ctx, chartArea } = chart;
    const centerX = (chartArea.left + chartArea.right) / 2;
    const centerY = chartArea.bottom;
    const radius = Math.min(chartArea.width, chartArea.height) / 2;

    ctx.save();
    ctx.fillStyle = 'text.secondary';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // 0 のラベル（左端）
    ctx.fillText('0', centerX - radius + 8, centerY - 79);

    // 0.5 のラベル（中央上）
    ctx.fillText('0.5', centerX, centerY - radius - 79);

    // 1 のラベル（右端）
    ctx.fillText('1', centerX + radius - 8, centerY - 79);

    ctx.restore();
  },
};

export default function SemiCircleChart(props: Props) {
  const t = useTranslations('SemicirclePanel');
  const theme = useTheme();

  // 中央テキストの値をrefで保持
  const centerValueRef = useRef("0.00");

  const centerValue = useMemo(() => {
    if (
      props.markerPositions.length > 0 &&
      props.selectedMarkerIdx !== null &&
      props.markerPositions[props.selectedMarkerIdx]
    ) {
      const marker = props.markerPositions[props.selectedMarkerIdx];
      return marker.values?.[0] !== undefined && marker.values?.[0] !== null
        ? marker.values[0].toFixed(2)
        : "0.00";
    }
    return "0.00";
  }, [props.markerPositions, props.selectedMarkerIdx]);

  // centerValueが変わるたびにrefを更新
  useEffect(() => {
    centerValueRef.current = centerValue;
  }, [centerValue]);

  // プラグインはrefから値を参照
  const centerTextPlugin: Plugin = {
    id: 'centerText',
    beforeDraw: (chart, _args, options) => {
      const { ctx, chartArea } = chart;
      const text = centerValueRef.current;
      const color = options.color as string ?? '#000';
      ctx.save();
      ctx.font = `${(chartArea.height / 114).toFixed(2)}em sans-serif`;
      ctx.textBaseline = 'middle';
      ctx.fillStyle = color;
      const textX = Math.round((chartArea.width - ctx.measureText(text).width) / 2);
      const textY = chartArea.height / 1.5;
      ctx.fillText(text, textX, textY);
      ctx.restore();
    },
  };

  // オプションの定義
  const semiCircleOptions = useMemo(() => ({
    rotation: -90, // 開始角度
    circumference: 180, // 半円
    cutout: '60%', // ドーナツの太さを調整
    radius: '100%', // 外半径を100%に設定
    plugins: {
      legend: { display: false },
      centerText: {
        color: theme.palette.text.primary,
      },
    },
  }), [theme]);

  const semiCircleData = useMemo(() => {
    const backgroundColor = alpha(theme.palette.primary.main, 1.0);
    const borderColor = theme.palette.primary.dark;
    return {
      datasets: [
        {
          label: t('label'),
          data: props.markerPositions.length > 0 && props.selectedMarkerIdx !== null ? 
                  [props.markerPositions[props.selectedMarkerIdx].values[0], 1 - props.markerPositions[props.selectedMarkerIdx].values[0]] : 
                  [0.0, 0.0],
          backgroundColor: [backgroundColor, '#e0e0e0'],
          borderColor: [borderColor, '#d0d0d0'],
          borderWidth: 1,
        },
      ],
    }
  }, [props.markerPositions, props.selectedMarkerIdx, theme]);

  return (
    <Stack sx={{ position: "relative", padding: 2 }}>
      <Box
        sx={{
          position: 'relative',
          top: -50
        }}
      >
        <Doughnut
          data={semiCircleData}
          options={semiCircleOptions}
          plugins={[centerTextPlugin, scaleLabelsPlugin]}
        />
      </Box>
    {props.selectedMarkerIdx === null && (
      <Box
        sx={{
          position: "fixed",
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
}