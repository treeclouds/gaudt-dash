const domain = "api";
const timeStart = "2023-04-01%2000:00:00";
const timeEnd = "2023-04-28%2023:59:59";

export const getLocations = async ({ transport, origin }) => {
  try {
    const res = await fetch(
      `https://${domain}.gaudt.org/pmvt/cp/getlocations?city=Jakarta&mode=${transport}${
        origin ? `&origin=${origin}` : ``
      }`,
    );

    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

export const getGeoJson = async ({ transport, time }) => {
  try {
    const res = await fetch(
      `https://${domain}.gaudt.org/pmvt/cp/getgeojson?city=Jakarta&starttime=${time[0]}%2B07:00&endtime=${time[1]}%2B07:00&mode=${transport}`,
    );

    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};
export const getAllDataFlowMap = async ({ transport, time }) => {
  try {
    const res = await fetch(
      `https://${domain}.gaudt.org/pmvt/cp/getdata?city=Jakarta&starttime=${time[0]}%2B07:00&endtime=${time[1]}%2B07:00&mode=${transport}&sort=desc&f=flow`,
    );
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

export const getAllDataHeatMap = async ({ transport, time }) => {
  try {
    const res = await fetch(
      `https://${domain}.gaudt.org/pmvt/cp/getdata?city=Jakarta&starttime=${time[0]}%2B07:00&endtime=${time[1]}%2B07:00&mode=${transport}&sort=desc&limit=12`,
    );
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

export const getTotalTrip = async ({
  origin,
  destination,
  transport,
  time,
}) => {
  console.log(origin, destination, transport, time);
  try {
    const res = await fetch(
      `https://${domain}.gaudt.org/pmvt/cp/getdata?city=Jakarta&starttime=${time[0]}%2B07:00&endtime=${time[1]}%2B07:00&mode=${transport}&origin=${origin}&destination=${destination}&sort=desc&f=flow`,
    );
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

export const getTotalTrip2 = async ({ transport, time }) => {
  try {
    const res = await fetch(
      `https://${domain}.gaudt.org/pmvt/cp/getdata?city=Jakarta&starttime=${timeStart}%2B07:00&endtime=${timeEnd}%2B07:00&mode=${transport}&sort=desc&f=flow`,
    );
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

export const getOriginDestinations = async () => {
  try {
    const res = await fetch(`/getdatacommutingpattern.json`);
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

export const getODTRend = async ({ ODC, transport, time }) => {
  try {
    const res1 = await fetch(
      `https://${domain}.gaudt.org/pmvt/cp/getodtrend?city=Jakarta&starttime=${time[0]}%2B07:00&endtime=${time[1]}%2B07:00&mode=${transport}`,
    );

    const res2 = await fetch(
      `https://${domain}.gaudt.org/pmvt/cp/getodtrend?city=Jakarta&starttime=${time[0]}%2B07:00&endtime=${time[1]}%2B07:00&mode=${transport}&origin=${ODC[1]}&destination=${ODC[3]}`,
    );

    const data1 = await res1.json();
    const data2 = await res2.json();
    return { data1: data1, data2: data2 };
  } catch (error) {
    console.log(error);
  }
};

export const getODTravelTime = async ({ ODC, jakarta, transport, time }) => {
  try {
    const res =
      jakarta === true
        ? await fetch(
            `https://${domain}.gaudt.org/pmvt/cp/getodtraveltime?city=Jakarta&starttime=${time[0]}%2B07:00&endtime=${time[1]}%2B07:00&mode=${transport}`,
          )
        : await fetch(
            `https://${domain}.gaudt.org/pmvt/cp/getodtraveltime?city=Jakarta&starttime=${time[0]}%2B07:00&endtime=${time[1]}%2B07:00&mode=${transport}&origin=${ODC[1]}&destination=${ODC[3]}`,
          );

    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

export const getModeSplit = async ({ ODC, transport, time }) => {
  try {
    const res = await fetch(
      `https://${domain}.gaudt.org/pmvt/cp/getmodesplit?city=Jakarta&starttime=${time[0]}%2B07:00&endtime=${time[1]}%2B07:00&origin=${ODC[1]}&destination=${ODC[3]}`,
    );

    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};
