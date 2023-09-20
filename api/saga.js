import axios from "axios";

const BASE_URL = "https://api.mapbox.com/isochrone/v1";
const BASE_URL_DEV = "https://api-dev.gaudt.com";

export async function getIsochroneJsonFunction(payload, token) {
  return new Promise(async (resolve) => {
    axios
      .get(
        `${BASE_URL}/mapbox/${payload.mode}/${payload.location}?contours_minutes=${payload.time}&polygons=true&denoise=1&access_token=${token}`,
        {}
      )
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getPOIFunction(payload, token) {
  //http://api-dev.gaudt.com/hnt/getnearbypois?coordinates=106.822716,-6.201173&radius=250&limit=50&dedupe=1&layers=poi_label
  return new Promise(async (resolve) => {
    axios
      .get(
        `${BASE_URL_DEV}/hnt/getnearbypois?coordinates=${payload.location}&radius=${payload.radius}&limit=${payload.limit}&dedupe=1&layers=poi_label`,
        {}
      )
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}
export async function getNearByPointIconBuildingFunction(api_id) {
  return new Promise(async (resolve) => {
    axios
      .get(`${BASE_URL_DEV}/acc/getgeojson?json_id=${api_id}`, {})
      // .get("https://api-dev.gaudt.com/acc/getgeojson?api_data_id=mbox_tilequery_20230725-150256%2B0700.geojson",{})
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getDirectionAPIFunction(start, end, mode) {
  return new Promise(async (resolve) => {
    axios
      .get(
        `${BASE_URL_DEV}/nkroute_dev?start=${start}&end=${end}&mode=${mode}`,
        {}
      )
      //  .get("http://api-dev.gaudt.com/nkroute_dev?start=-6.169824990762937,106.90066337585449&end=-6.2774195885844435,106.79861068725587&mode=transit",{})
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getDataAccessibilityFunction(payload) {
  return new Promise(async (resolve) => {
    axios
      .get(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${payload.name}.json?country=id&access_token=${payload.token}`,
        {}
      )
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getCoordinateAccessibilityFunction(payload) {
  return new Promise(async (resolve) => {
    axios
      .get(
        `https://api.mapbox.com/search/searchbox/v1/retrieve/${payload.metaID}?session_token=${payload.session}&access_token=${payload.token}`,
        {}
      )
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getDirectionDetailsTransitOrDrivingFunction(fileName) {
  return new Promise(async (resolve) => {
    axios
      .get(`${BASE_URL_DEV}/nkroute_file?filename=${fileName}`, {})
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getCountHeatMapFunction(mode) {
  return new Promise(async (resolve) => {
    axios
      .get(
        `https://api.gaudt.com/pmvt/cp/getdata?city=Jakarta&starttime=2023-04-01%2000:00:00%2B07:00&endtime=2023-04-28%2023:59:59%2B07:00&mode=${mode}`,
        {}
      )
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getGlossaryList(mode="reports") {
  return new Promise(async (resolve) => {
    axios
      .get(
        `https://api-dev.gaudt.com/${mode}/getglossary?city=Jakarta`,
        {}
      )
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}