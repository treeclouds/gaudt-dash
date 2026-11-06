import { useState } from "react";
import RefreshIcon from "@mui/icons-material/Refresh";
import ThresholdFields from "../ThresholdFields";
import {
  Panel,
  PanelHeader,
  PanelTitle,
  Tabs,
  Tab,
  GenerateButton,
  LoadingSpinner,
} from "./element";

const GROUPS = [
  {
    key: "flow",
    label: "Flow",
    fields: [
      { key: "low_flow_threshold", label: "Low Flow", placeholder: "100" },
      {
        key: "moderate_flow_threshold",
        label: "Moderate Flow",
        placeholder: "300",
      },
      { key: "high_flow_threshold", label: "High Flow", placeholder: "500" },
    ],
  },
  {
    key: "pressure",
    label: "Pressure",
    fields: [
      {
        key: "low_density_threshold",
        label: "Low Density",
        placeholder: "2",
      },
      {
        key: "high_density_threshold",
        label: "High Density",
        placeholder: "6",
      },
      {
        key: "slow_movement_threshold",
        label: "Slow Movement",
        placeholder: "1",
      },
      {
        key: "fast_movement_threshold",
        label: "Fast Movement",
        placeholder: "4",
      },
    ],
  },
  {
    key: "throughput",
    label: "Throughput",
    fields: [
      {
        key: "max_capacity_people",
        label: "Max Capacity",
        placeholder: "1000",
      },
      {
        key: "overused_efficiency_threshold",
        label: "Overused (%)",
        placeholder: "90",
      },
      {
        key: "underused_efficiency_threshold",
        label: "Underused (%)",
        placeholder: "30",
      },
    ],
  },
];

/**
 * ThresholdPanel — all optional report thresholds in one place.
 *
 * Props:
 *  - thresholds / setThresholds: shared state map (keys = API param names)
 *  - onGenerate: () => void
 *  - isLoading: boolean
 */
const ThresholdPanel = ({ thresholds, setThresholds, onGenerate, isLoading }) => {
  const [activeGroup, setActiveGroup] = useState(GROUPS[0].key);

  const group = GROUPS.find((g) => g.key === activeGroup) || GROUPS[0];

  const handleChange = (key, value) => {
    setThresholds((prev) => ({ ...prev, [key]: value }));
  };

  const isFlowValid = () => {
    const low = parseFloat(thresholds.low_flow_threshold) || 0;
    const moderate = parseFloat(thresholds.moderate_flow_threshold) || 0;
    const high = parseFloat(thresholds.high_flow_threshold) || 0;
    return low < moderate && moderate < high;
  };

  return (
    <Panel>
      <PanelHeader>
        <PanelTitle>Thresholds</PanelTitle>
        <GenerateButton onClick={onGenerate} disabled={isLoading || !isFlowValid()}>
          {isLoading ? (
            <>
              <LoadingSpinner />
              Generating...
            </>
          ) : (
            <>
              <RefreshIcon style={{ fontSize: "14px" }} />
              Generate
            </>
          )}
        </GenerateButton>
      </PanelHeader>

      <Tabs>
        {GROUPS.map((item) => (
          <Tab
            key={item.key}
            type="button"
            $active={item.key === activeGroup}
            onClick={() => setActiveGroup(item.key)}
          >
            {item.label}
          </Tab>
        ))}
      </Tabs>

      <ThresholdFields
        fields={group.fields}
        values={thresholds}
        onChange={handleChange}
        columns={2}
      />
    </Panel>
  );
};

export default ThresholdPanel;
