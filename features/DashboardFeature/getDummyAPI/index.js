import { useEffect, useState } from "react";
import { JsonPlaceHolder } from "../../../pages/api";

export const GetDummyAPI = () => {
  const [data, setData] = useState();
  useEffect(() => {
    try {
      JsonPlaceHolder().then((data) => setData(data.title));
    } catch (err) {
      console.log(err);
    }
  }, []);

  return (
    <>
      <br />
      {data}
    </>
  );
};
