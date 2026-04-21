import { BASE_URL_DEV } from "@/api/saga";

export const getDwellTimeMedian = async ({ time1, time2 }) => {
  try {
    const res = await fetch(
      `${BASE_URL_DEV}/pmvt/ip/getdwelltime?city=Jakarta&starttime=${time1}%2B07:00&endtime=${time2}%2B07:00&mode=TJ&sort=asc`,
    );
    const data = await res.json();
    return data;
  } catch (error) {
    console.log("error getDwellTime", error);
  }
};
export const getDwellTimeBreakdown = async ({
  dwellBreakdownVal,
  time1,
  time2,
}) => {
  try {
    const res = await fetch(
      `${BASE_URL_DEV}/pmvt/ip/getdwelltime?city=Jakarta&starttime=${time1}%2B07:00&endtime=${time2}%2B07:00&mode=${dwellBreakdownVal}&sort=asc&aggregate=false`,
    );
    const data = await res.json();
    return data;
  } catch (error) {
    console.log("error getDwellTime", error);
  }
};
export const getTFFMedian = async ({ time1, time2 }) => {
  try {
    const res = await fetch(
      `${BASE_URL_DEV}/pmvt/ip/gettransferflow?city=Jakarta&starttime=${time1}%2B07:00&endtime=${time2}%2B07:00&mode=TJ&origin=HALTE%20ADAM%20MALIK%20-%20BRT&sort=asc`,
    );
    const data = await res.json();
    return data;
  } catch (error) {
    console.log("error getDwellTime", error);
  }
};

export const getTFFBreakdown = async ({
  TranferFlowBreakdownVal,
  TranferFlowBreakdownSt,
  time1,
  time2,
}) => {
  try {
    const res = await fetch(
      `${BASE_URL_DEV}/pmvt/ip/gettransferflow?city=Jakarta&starttime=${time1}%2B07:00&endtime=${time2}%2B07:00&mode=${TranferFlowBreakdownVal}&origin=${TranferFlowBreakdownSt}&sort=asc&aggregate=false`,
    );
    const data = await res.json();
    return data;
  } catch (error) {
    console.log("error getDwellTime", error);
  }
};

export const getLocations = async ({ transport }) => {
  try {
    const res = await fetch(
      `${BASE_URL_DEV}/pmvt/cp/getlocations?city=Jakarta&mode=${transport}`,
    );
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};
