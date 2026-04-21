import axios from "axios";
const BASE_URL = "https://api.mapbox.com/isochrone/v1";
const BASE_URL_DEV = "https://api.gaudt.org";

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
          {},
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
      `${BASE_URL_DEV}/hnt/geteconomicdata?location=Jakarta%20Pusat&type=all`,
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
      `${BASE_URL_DEV}/tcnf/livetraffic?city=Jakarta&location=all`,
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
export const fetchData2 = async (city = "jakarta") => {
  try {
    const res = await fetch(
      `${BASE_URL_DEV}/tcnf/getlocations?city=${encodeURIComponent(city)}`,
    );

    if (!res.ok) {
      throw new Error("Failed to fetch data");
    } else {
      const data = await res.json();
      const getloc = [];
      data.locations.map((result) =>
        getloc.push({
          label: result.name || "Unknown",
          value: result.name || "Unknown",
          directions: (result.directions || "unknown").toLowerCase(),
        }),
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
      `${BASE_URL_DEV}/tcnf/livetraffic?city=Jakarta&location=all`,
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
        city,
      )}&location=all`,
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
  endTime,
) => {
  try {
    const res = await fetch(
      `${BASE_URL_DEV}/tcnf/getdata?location=Balikpapan&direction=all&starttime=${startDate}%20${startTime}%2B07:00&endtime=${endDate}%20${endTime}%2B07:00&type=vol&period=hour`,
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
      `${BASE_URL_DEV}/tcnf/getdata?location=Balikpapan&direction=all&starttime=${startDate}%20${startTime}%2B07:00&endtime=${endDate}%20${endTime}%2B07:00&type=${type}&period=${condition}`,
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
      `${BASE_URL_DEV}/tcnf/getdata?location=Balikpapan&direction=all&starttime=${startDate}%20${startTime}%2B07:00&endtime=${endDate}%20${endTime}%2B07:00&type=${type}&period=${condition}&voltype=mode`,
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

export const MonitorTable = async (page, dataTable, city = "tnt-pos") => {
  const cityKey = (city || "").toString().toLowerCase();

  // For Jakarta: return empty table (for now)
  if (cityKey === "jakarta") return [];

  try {
    const res = await fetch(
      `${BASE_URL_DEV}/tcnf/getlocations?city=${encodeURIComponent(cityKey)}`,
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const { locations = [] } = await res.json();

    // Take first 10 roads
    const roads = locations.slice(0, 10);

    // Hardcoded demo numbers
    const mockSpeeds = [18, 17, 16, 15, 14, 13, 12, 11, 10, 9];
    const mockRankChange = [0, +1, -1, 0, 0, +2, -2, +1, -1, 0];

    return roads.map((item, i) => {
      const rank_change = mockRankChange[i] ?? 0;
      const perHour = mockSpeeds[i] ?? 8;
      const status =
        rank_change > 0 ? "up" : rank_change < 0 ? "down" : "neutral";
      return {
        rank: i + 1,
        rank_change,
        streetName: item.name,
        perHour,
        status,
      };
    });
  } catch (err) {
    console.error("MonitorTable error:", err);
    return [];
  }
};

export const ForecastTraffic = async (pos, period) => {
  const submenu = ["speed", "vol"];
  const res = await fetch(
    `${BASE_URL_DEV}/tcnf/livetraffic_forecast?city=Jakarta&location=Balikpapan&direction=all&type=${submenu[pos]}&period=${period}`,
  );
  const data = await res.json();
  return data.dataset.source;
};

export const getGeoJsonPerRoad = async (a) => {
  try {
    const res = await fetch(
      `${BASE_URL_DEV}/tcnf/getgeojson?location=${a}&direction=in`,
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
      `${BASE_URL_DEV}/tcnf/getgeojson?city=Jakarta&location=all`,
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
      `${BASE_URL_DEV}/frontend/config?city=${formattedCity}`,
    );
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};
