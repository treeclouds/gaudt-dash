import React from 'react';
import {
  Container,
  RedBar,
  BlueBar,
  MiddleLine,
  LabelWrapper,
} from './element';

const ProgressBar = ({
  type = 'value',
  valueRed = 0,
  valueBlue = 0,
  height = 20,
  showLabel = false,
}) => {
  let redWidth = 0;
  let blueWidth = 0;

  if (type === 'percentage') {
    redWidth = valueRed;
    blueWidth = valueBlue;
  } else {
    const total = valueRed + valueBlue;
    redWidth = total > 0 ? (valueRed / total) * 100 : 0;
    blueWidth = total > 0 ? (valueBlue / total) * 100 : 0;
  }

  return (
    <Container height={height}>
      <RedBar width={redWidth} />
      <BlueBar width={blueWidth} />
      <MiddleLine />
      {showLabel && (
        <LabelWrapper>
          <span>{type === 'percentage' ? `${valueRed}%` : valueRed}</span>
          <span>{type === 'percentage' ? `${valueBlue}%` : valueBlue}</span>
        </LabelWrapper>
      )}
    </Container>
  );
};

export default ProgressBar;
