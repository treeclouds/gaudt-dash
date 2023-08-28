import Image from "next/image";
import { formatCurrency } from "../../../../utils/formatter";
import { Body, Box, Divider, IconTitle, Label, Row, Value } from "./element";

const MultiCard = ({ color, data }) => {
  return (
    <Box>
      <Body>
        <IconTitle color={color}>
          <Image
            alt="/icons/housingPrice.svg"
            src="/icons/housingPrice.svg"
            width={20}
            height={20}
          />
          Average Home Price
        </IconTitle>
        <Row>
          <Value>{formatCurrency(data.averageHp)}</Value>
        </Row>
      </Body>
      <Divider />
      <Body>
        <IconTitle color={color}>
          <Image
            alt="/icons/rentalRates.svg"
            src="/icons/rentalRates.svg"
            width={20}
            height={20}
          />
          Rental Rates
        </IconTitle>
        <Row>
          <Label>Apartment:</Label>
          <Value>{formatCurrency(data.rentalApart)}</Value>
          <Label>/ Month</Label>
        </Row>
        <Row>
          <Label>House:</Label>
          <Value>{formatCurrency(data.rentalHouse)}</Value>
          <Label>/ Month</Label>
        </Row>
      </Body>
      <Divider />
      <Body>
        <IconTitle color={color}>
          <Image
            alt="/icons/housingPrice.svg"
            src="/icons/housingPrice.svg"
            width={20}
            height={20}
          />
          Mortgage
        </IconTitle>
        <Row>
          <Value>{formatCurrency(data.mortgage)}</Value>
        </Row>
      </Body>
    </Box>
  );
};

export default MultiCard;
