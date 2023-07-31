import axios from 'axios'

const BASE_URL = 'https://api.mapbox.com/isochrone/v1'
const BASE_URL_DEV = 'http://api-dev.gaudt.com'
export async function getIsochroneJsonFunction(payload, token) {
  return new Promise(async resolve => {
    axios
      .get(`${BASE_URL}/mapbox/${payload.mode}/${payload.location}?contours_minutes=${payload.time}&polygons=true&denoise=1&access_token=${token}`, {})
      .then(res => {
        resolve(res);
      })
      .catch(err => {
        resolve(err);
      });
  });
}

export async function getPOIFunction(payload,token) {
  //http://api-dev.gaudt.com/hnt/getnearbypois?coordinates=106.822716,-6.201173&radius=250&limit=50&dedupe=1&layers=poi_label
  return new Promise(async resolve => {
    axios
      .get(`${BASE_URL_DEV}/hnt/getnearbypois?coordinates=${payload.location}&radius=${payload.radius}&limit=${payload.limit}&dedupe=1&layers=poi_label&access_token=${token}"`, {})
      .then(res => {
        resolve(res);
      })
      .catch(err => {
        resolve(err);
      });
  });
}
export async function getNearByPointIconBuildingFunction(api_id) {
 // https://api-dev.gaudt.com/acc/getgeojson?api_data_id=mbox_tilequery_20230731-095807%2B0700.geojson
 return new Promise(async resolve => {
    axios
      .get(`${BASE_URL_DEV}/acc/getgeojson?api_data_id=${api_id}`, {})
      // .get("https://api-dev.gaudt.com/acc/getgeojson?api_data_id=mbox_tilequery_20230725-150256%2B0700.geojson",{})
      .then(res => {
        resolve(res);
      })
      .catch(err => {
        resolve(err);
      });
  });
}