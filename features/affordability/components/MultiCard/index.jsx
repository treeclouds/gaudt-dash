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
        <div className={`row`}>
          <div className={`col-4 t14-regular`}>Apartment</div>
          <div className={`col-8`}>
            <span className={`t16-bold`}>: {formatCurrency(data.rentalApart)}</span> <span className={`t14-regular`}>/ Month</span>
          </div>
        </div>
        <div className={`row`}>
          <div className={`col-4 t14-regular`}>House</div>
          <div className={`col-8`} >
            <span className={`t16-bold`}>: {formatCurrency(data.rentalHouse)}</span> <span className={`t14-regular`}>/ Month</span>
          </div>
        </div>
        {/* <div className={`row `}>
          <div className={`col-2 t14-regular`}>House:</div>
          <div className={`col-10 t16-bold`} style={{backgroundColor: 'blue'}}>
            {formatCurrency(data.rentalHouse)} / Month
          </div>
        </div> */}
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
          <Value>{formatCurrency(data.mortgage)} <span className={`t14-regular`}>/ Month</span></Value>
        </Row>
      </Body>
    </Box>
  );
};

export default MultiCard;
