// Component for title Option
// Props handle Onchange
// https://www.figma.com/file/hIguRiCFnMy1nBcAXvqHz7/%5BExt%5D-Visual-Exploration?type=design&node-id=2084-78026&mode=dev
import Image from "next/image";
import { Container, Icon, Title } from "./element";
export const TitleOption = ({ title, handleClick }) => {
  return (
    <Container>
      <Title>
        <p>{title.toUpperCase()}</p>
      </Title>
      <Icon>
        <Image
          onClick={handleClick}
          alt="/icons/options.svg"
          src={"/icons/options.svg"}
          width={20}
          height={20}
          style={{ cursor: "pointer" }}
          className="hidden"
        />
      </Icon>
    </Container>
  );
};
