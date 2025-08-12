import axios from "axios";
const BASE_URL = "https://api.mapbox.com/isochrone/v1";
const BASE_URL_DEV = "https://api.gaudt.com";

export async function getDataVizhints() {
  try {
    return new Promise(async (resolve) => {
      axios
        .get(`${BASE_URL_DEV}/hnt/datavizhints`)
        .then((res) => {
          resolve(res);
        })
        .catch((err) => {
          resolve(err);
        });
    });
  } catch (error) {}
}

export async function getSummary(_origin, _destination) {
  try {
    return new Promise(async (resolve) => {
      axios
        .get(
          `${BASE_URL_DEV}//hnt/getsummary?city=Jakarta&origin=${_origin}&destination=${_destination}`,
          {}
        )
        .then((res) => {
          resolve(res);
        })
        .catch((err) => {
          resolve(err);
        });
    });
  } catch (error) {}
}
export async function getDataAffordabilityMaps() {
  try {
    return new Promise(async (resolve) => {
      axios
        .get(`${BASE_URL_DEV}/hnt/getdata?location=Jakarta%20Pusat&level=rw`)
        .then((res) => {
          resolve(res);
        })
        .catch((err) => {
          resolve(err);
        });
    });
  } catch (error) {
    console.log("[ERROR]", error);
  }
}

export async function getEconomicData() {
  try {
    const res = await fetch(
      // "https://api-dev.gaudt.com/hnt/getinsights?location=Jakarta%20DKI"
      `${BASE_URL_DEV}/hnt/geteconomicdata?location=Jakarta%20Pusat&type=all`
    );
    if (!res.ok) {
      throw new Error("Failed to fetch data");
    } else {
      const data = await res.json();
      return data;
    }
  } catch (error) {
    console.log("[ERROR]", error);
  }
}

export async function fetchData() {
  try {
    const res = await fetch(
      `${BASE_URL_DEV}/tcnf/livetraffic?city=Jakarta&location=all`
    );
    if (!res.ok) {
      throw new Error("Failed to fetch data");
    } else {
      const data = await res.json();
      return data;
    }
  } catch (error) {
    console.log("[ERROR]", error);
  }
}

//MApAlternative, Traffic Policy
export const fetchData2 = async () => {
  try {
    const res = await fetch(`${BASE_URL_DEV}/tcnf/getlocations?city=Jakarta`);
    if (!res.ok) {
      throw new Error("Failed to fetch data");
    } else {
      const data = await res.json();
      const getloc = [];
      data.locations.map((result) =>
        getloc.push({
          label: result.name,
          value: result.name,
          directions: result.directions,
        })
      );
      return getloc.filter((a) => a.directions !== "unknown");
    }
  } catch (error) {
    console.log("eroor di", error);
  }
};

//Traffic Policy, filter, map
export const liveTraffic = async () => {
  try {
    const res = await fetch(
      `${BASE_URL_DEV}/tcnf/livetraffic?city=Jakarta&location=all`
    );
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

export const liveTrafficV3 = async (city = "tnt-pos") => {
  try {
    const res = await fetch(
      `${BASE_URL_DEV}/tcnf/livetrafficv3?city=${encodeURIComponent(
        city
      )}&location=all`
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("liveTraffic error:", error);
    return { features: [] };
  }
};

//Congestion Trend
export const getEchartsData = async (
  startDate,
  startTime,
  endDate,
  endTime
) => {
  try {
    const res = await fetch(
      `${BASE_URL_DEV}/tcnf/getdata?location=Balikpapan&direction=all&starttime=${startDate}%20${startTime}%2B07:00&endtime=${endDate}%20${endTime}%2B07:00&type=vol&period=hour`
    );
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

export async function getEchartsDummy(type, condition) {
  // console.log(condition)
  try {
    const startDate = "2023-01-30";
    const startTime = "12:00:00";
    const endDate = "2023-02-07";
    const endTime = "10:35:20";

    const res = await fetch(
      `${BASE_URL_DEV}/tcnf/getdata?location=Balikpapan&direction=all&starttime=${startDate}%20${startTime}%2B07:00&endtime=${endDate}%20${endTime}%2B07:00&type=${type}&period=${condition}`
    );
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
}

export async function volumeData(type, condition) {
  try {
    const startDate = "2023-01-30";
    const startTime = "12:00:00";
    const endDate = "2023-02-07";
    const endTime = "10:35:20";
    const volumeTest = await fetch(
      `${BASE_URL_DEV}/tcnf/getdata?location=Balikpapan&direction=all&starttime=${startDate}%20${startTime}%2B07:00&endtime=${endDate}%20${endTime}%2B07:00&type=${type}&period=${condition}&voltype=mode`
    );
    const datatest = await volumeTest.json();
    return datatest;
  } catch (error) {
    console.log(error);
  }
}

export async function getAllArea(_city) {
  try {
    const res = await fetch(`${BASE_URL_DEV}/hnt/getlocations?city=${_city}`);
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
}

export const MonitorTable = async (page, dataTable) => {
  const getData = await fetch(
    `${BASE_URL_DEV}/tcnf/gettop10?type=speed&sort=asc&options=in`
  );
  const res = await getData.json();
  const data = res.dataset.source.slice(1).map((a) => {
    const temp = a[1] > 0 ? "up" : a[1] < 0 ? "down" : "neutral";
    return {
      rank: a[0],
      rank_change: a[1],
      streetName: a[2],
      perHour: a[3],
      status: temp,
    };
  });
  return data;
  // if (page == 1) {
  //   return data.slice(0, 5)
  // } else {
  //   return data.slice(5, 10)
  // }
};

export const ForecastTraffic = async (pos, period) => {
  const submenu = ["speed", "vol"];
  const res = await fetch(
    `${BASE_URL_DEV}/tcnf/livetraffic_forecast?city=Jakarta&location=Balikpapan&direction=all&type=${submenu[pos]}&period=${period}`
  );
  const data = await res.json();
  return data.dataset.source;
};

export const getGeoJsonPerRoad = async (a) => {
  try {
    const res = await fetch(
      `${BASE_URL_DEV}/tcnf/getgeojson?location=${a}&direction=in`
    );
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

export const getAllroadsforEnvironment = async (a) => {
  try {
    const res = await fetch(
      `${BASE_URL_DEV}/tcnf/getgeojson?city=Jakarta&location=all`
    );
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

export const getAllCityListDropDownFunction = async () => {
  try {
    const res = await fetch(`${BASE_URL_DEV}/frontend/config?value=all`);
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

export const getDetailCityListDropdownFunction = async (city) => {
  try {
    const formattedCity = city.toLowerCase().replace(/\s+/g, "_");
    const res = await fetch(
      `${BASE_URL_DEV}/frontend/config?city=${formattedCity}`
    );
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};
