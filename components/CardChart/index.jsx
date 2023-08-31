import Image from "next/image";
import { Card, Title } from "./element";
import ReactEcharts from "echarts-for-react"

const CardChart = ({ title, icon, option, height }) => {
  return (
    <Card>
      <Title className="t16-bold">
        {title}
        {icon ? (
          <Image src={icon} alt="Icon" width={14} height={14} />
        ) : null}
      </Title>
      <ReactEcharts
        style={{  margin: 0, padding: 0, width: "100%", height: height?height:"364px" }}
        option={option}
        notMerge={true}

      />
    </Card>
  );
};

export default CardChart;
