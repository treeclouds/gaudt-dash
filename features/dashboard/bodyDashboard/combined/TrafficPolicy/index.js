import { Congecompo } from "../Monitor/Congecompo/index";
import { CongesTable } from "../Monitor/Table";
export const TrafficPolicy = (props) => {
  console.log(props);
  console.log("trafic");
  return (
    <div>
      {props.user == "B" ? <CongesTable /> : "" ? "" : ""}
      <Congecompo user={props.user} />
    </div>
  );
};
