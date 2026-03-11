import { BASE_URL_DEV } from "@/api/saga";

export const MonitorTable = async (page, dataTable) => {
  const getData = await fetch(
    `${BASE_URL_DEV}/tcnf/gettop10?type=speed&sort=asc&options=in`,
  );
  const res = await getData.json();
  // console.log(
  //   res.dataset.source.slice(1).map((a) => {
  //     return { streetName: a[2], perHour: a[3], status: "down" }
  //   })
  // )
  const data = res.dataset.source.slice(1).map((a) => {
    return { streetName: a[2], perHour: a[3], status: "down" };
  });

  if (page == 1) {
    return data.slice(0, 5);
  } else {
    return data.slice(5, 10);
  }
};
