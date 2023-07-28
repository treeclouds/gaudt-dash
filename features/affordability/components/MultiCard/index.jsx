import Image from "next/image";
import { formatCurrency } from "../../../../utils/formatter";
import { Body, Box, Divider, IconTitle, Label, Row, Value } from "./element";

const MultiCard = ({ color }) => {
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
          <Value>Rp1.442.001.255</Value>
        </Row>
      </Body>
      <Divider/>
      <Body>
        <IconTitle color={color}>
          <Image
            alt="/icons/housingPrice.svg"
            src="/icons/housingPrice.svg"
            width={20}
            height={20}
          />
            Rental Rates
        </IconTitle>
        <Row>
            <Label>Apartment:</Label>
          <Value>Rp1.442.001.255</Value>
          <Label>/ Month</Label>
        </Row>
      </Body>
    </Box>
  );
};

export default MultiCard;
