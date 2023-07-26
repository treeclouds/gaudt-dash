import axios from 'axios'

const BASE_URL = 'https://api.mapbox.com/isochrone/v1'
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
