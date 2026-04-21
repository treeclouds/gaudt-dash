import { COLOR_ROADS, COLOR_CHOKEPOINTS } from "..";
import {
  VaranasiLegendWrapper,
  VaranasiLegendTitle,
  VaranasiLegendItem,
  VaranasiLegendLine,
} from "./element";

const VaranasiLegend = ({ bottom, left }) => {
  return (
    <VaranasiLegendWrapper left={left} bottom={bottom}>
      <VaranasiLegendTitle>Varanasi Overlay</VaranasiLegendTitle>

      <VaranasiLegendItem>
        <VaranasiLegendLine color={COLOR_ROADS} />
        <span>Top Crowded Route</span>
      </VaranasiLegendItem>

      <VaranasiLegendItem>
        <VaranasiLegendLine color={COLOR_CHOKEPOINTS} thick />
        <span>Choke Points to Shri Kashi Vishwanath Temple</span>
      </VaranasiLegendItem>
    </VaranasiLegendWrapper>
  );
};

export default VaranasiLegend;
