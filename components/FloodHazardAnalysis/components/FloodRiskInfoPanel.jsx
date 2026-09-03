// components/FloodRiskInfoPanel.js

import {
  PanelWrapper,
  PanelTitle,
  IntroText,
  IntroList,
  IntroSubList,
  WeightsText,
  CriteriaTable,
  TableHeaderCell,
  TableBodyCell,
} from "./element";

export default function FloodRiskInfoPanel({ config }) {
  return (
    <PanelWrapper>
      <PanelTitle className="t20-semibold">{config.title}</PanelTitle>

      {config.introText && (
        <IntroText className="t14-regular">{config.introText}</IntroText>
      )}

      {config.introList && config.introList.length > 0 && (
        <IntroList className="t14-regular">
          {config.introList.map((item) => (
            <li key={item.label}>
              {item.label}
              {item.subItems && item.subItems.length > 0 && (
                <IntroSubList>
                  {item.subItems.map((sub) => (
                    <li key={sub}>{sub}</li>
                  ))}
                </IntroSubList>
              )}
            </li>
          ))}
        </IntroList>
      )}

      {config.weightsText && (
        <WeightsText className="t14-regular">{config.weightsText}</WeightsText>
      )}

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
