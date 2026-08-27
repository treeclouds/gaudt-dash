// components/FloodRiskInfoPanel.js

import {
  PanelWrapper,
  PanelTitle,
  PanelIntro,
  CriteriaTable,
  TableHeaderCell,
  TableBodyCell,
} from "./element";

export default function FloodRiskInfoPanel({ config }) {
  return (
    <PanelWrapper>
      <PanelTitle className="t20-semibold">{config.title}</PanelTitle>

      {/* <PanelIntro className="t14-regular">{config.intro}</PanelIntro> */}

      <CriteriaTable>
        <thead>
          <tr>
            <TableHeaderCell className="t14-semibold">Criteria</TableHeaderCell>
            <TableHeaderCell className="t14-semibold">Weight</TableHeaderCell>
            <TableHeaderCell className="t14-semibold">Reason</TableHeaderCell>
          </tr>
        </thead>
        <tbody>
          {config.criteria.map((row) => (
            <tr key={row.label}>
              <TableBodyCell className="t14-regular">{row.label}</TableBodyCell>
              <TableBodyCell className="t14-regular">
                {row.weight.toFixed(2)}
              </TableBodyCell>
              <TableBodyCell className="t14-regular">
                {row.reason}
              </TableBodyCell>
            </tr>
          ))}
        </tbody>
      </CriteriaTable>
    </PanelWrapper>
  );
}
