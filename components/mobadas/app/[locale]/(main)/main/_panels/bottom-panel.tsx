import { Box, Tabs, Tab } from "@mui/material";
import React, { useState } from "react";
// import { LAYERS } from "../_layer/layer-func";
import { useLayerStore } from "@/store/useLayerStore";
import { MarkerInfo } from "@/store/useMakerStore";
import BarChart from "../_graph/bar-chart";
import CustomTable from "../_graph/chart-table";
import { useTranslations } from 'next-intl';

type Props = {
  markerPositions: MarkerInfo[];
  selectedMarkerIdx: number | null;
  setSelectedMarkerIdx: (idx: number | null) => void;
  width: number | string;
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

export default function BottomPanel(props: Props) {
  const t = useTranslations('BottomPanel');
  const [value, setValue] = useState(0);
  const layers = useLayerStore((state) => state.layers);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box 
      sx={{
        width: props.width,
        height: '100%',
        display: 'flex',
        flexDirection: 'column' 
      }}
    >
      {/* Tabs部分を固定 */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', flexShrink: 0 }}>
        <Tabs value={value} onChange={handleChange}>
          <Tab label={t('tabs.bar')} {...a11yProps(0)} />
          <Tab label={t('tabs.tableSI')} {...a11yProps(1)} />
          <Tab label={t('tabs.tableSVL')} {...a11yProps(2)} />
          {/* {isAdvanced && 
            <Tab label="⭐️Advanced" {...a11yProps(3)} />
          } */}
        </Tabs>
      </Box>
      {/* パネル部分をスクロール可能に */}
      <Box sx={{ flex: 1, overflowY: 'auto', minHeight: 0 }}>
        <CustomTabPanel value={value} index={0}>
          <BarChart
            markerPositions={props.markerPositions}
            selectedMarkerIdx={props.selectedMarkerIdx}
            setSelectedMarkerIdx={props.setSelectedMarkerIdx}
          />
        </CustomTabPanel>
        
        {layers && layers.length >= 15 && (
          <>
          <CustomTabPanel value={value} index={1}>
            <CustomTable
              columnNames={[
                t('columnNames.site'),
                t('columnNames.latitude'),
                t('columnNames.longitude'),
                layers[0].shortLabel2,
                ...layers.slice(7, 15).map(layer => layer.shortLabel2)
              ]}
              values={props.markerPositions.map((marker, idx) => [
                idx + 1,
                marker.lat ?? "null",
                marker.lon ?? "null",
                marker.values[0] != null ? marker.values[0].toFixed(2) : "null",
                ...marker.values.slice(7, 15).map(value =>
            value != null ? value.toFixed(2) : "null"
                )
              ])}
              selectedMarkerIdx={props.selectedMarkerIdx}
              setSelectedMarkerIdx={props.setSelectedMarkerIdx}
            />
          </CustomTabPanel>

          <CustomTabPanel value={value} index={2}>
            <CustomTable
              columnNames={[
                t('columnNames.site'),
                t('columnNames.latitude'),
                t('columnNames.longitude'),
                ...layers.slice(1, 7).map(layer => layer.shortLabel2)
              ]}
              values={props.markerPositions.map((marker, idx) => [
                idx + 1,
                marker.lat ?? "null",
                marker.lon ?? "null",
                ...marker.values.slice(1, 7).map(value =>
            value != null ? value.toFixed(2) : "null"
                )
              ])}
              selectedMarkerIdx={props.selectedMarkerIdx}
              setSelectedMarkerIdx={props.setSelectedMarkerIdx}
            />
          </CustomTabPanel>
          {/* <CustomTabPanel value={value} index={3}>
            <Box height={"100vh"} >
              <ScrollableThumbnailGallery
                images={imageUrls}
              />
            </Box>
          </CustomTabPanel> */}
          </>
        )}
      </Box>
    </Box>
  );
}