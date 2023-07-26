import Image from "next/image";
import { Box, Content, IconTitle, Body, Param, Value } from "./element";

const SingleCard = ({ border, title, color, value, param, iconURL }) => {
  return (
    <Box border={border}>
      <Content>
        <IconTitle color={color}>
          <Image
            alt={iconURL ? iconURL : ""}
            src={iconURL ? iconURL : ""}
            width={20}
            height={20}
          />
          {title}
        </IconTitle>
        <Body>
            <Value>
                {value ? value : 0}
            </Value>
            <Param>/ {param ? param : "Month"}</Param>
        </Body>
      </Content>
    </Box>
  );
};

export default SingleCard;
