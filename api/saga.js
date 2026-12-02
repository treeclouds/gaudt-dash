import axios from "axios";

export const BASE_URL = "https://api.mapbox.com/isochrone/v1";

export const TITILER_BASE_URL =
  "https://titiler-800086329118.asia-southeast1.run.app";

export const BASE_URL_DEV = "https://api.gaudt.org";
export const BASE_URL_DENSITY = "https://api-dev.gaudt.org";
export const BASE_URL_DENSITY2 = "https://api-dev2.gaudt.org";
export const BASE_URL_NEW = "https://api2.gaudt.org";
export const BASE_URL_NEW3 = "https://api3.gaudt.org";
// export const BASE_URL_DENSITY = 'http://ec2-13-229-199-247.ap-southeast-1.compute.amazonaws.com'

export async function getDataAffordability() {
  return new Promise(async (resolve) => {
    axios
      .all([
        axios.get(
          "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-pusat-rw_v2.geojson",
        ),
        axios.get(
          "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-selatan-rw_v2.geojson",
        ),
        axios.get(
          "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-barat-rw_v2.geojson",
        ),
        axios.get(
          "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-timur-rw_v2.geojson",
        ),
        axios.get(
          "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-utara-rw_v2.geojson",
        ),
      ])
      .then(
        axios.spread((data1, data2, data3, data4, data5) => {
          // const result = data1.data.features
          // output of req.
          // const result = data1 + data2 + data3 + data4 + data5
          // console.log("RESULT", result)

          const result = data1.data.features.concat(
            data2.data.features,
            data3.data.features,
            data4.data.features,
            data5.data.features,
          );
          console.log("REUSLT", result);
          resolve(result);
        }),
      )
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getIsochroneJsonFunction(payload, token) {
  return new Promise(async (resolve) => {
    axios
      .get(
        `${BASE_URL}/mapbox/${payload.mode}/${payload.location}?contours_minutes=${payload.time}&polygons=true&denoise=1&access_token=${token}`,
        {},
      )
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getPeakTravelTime({
  origin,
  destination,
  transport,
  time,
}) {
  try {
    if (origin && destination) {
      return new Promise(async (resolve) => {
        axios
          .get(
            `${BASE_URL_DEV}/pmvt/cp/getodtrend?city=Jakarta&starttime=${time[0]}%2B07:00&endtime=${time[1]}%2B07:00&mode=${transport}&origin=${origin}&destination=${destination}`,
            {},
          )
          .then((res) => {
            resolve(res);
          })
          .catch((err) => {
            resolve(err);
          });
      });
    } else {
      // return await data.json()
      return new Promise(async (resolve) => {
        axios
          .get(
            `${BASE_URL_DEV}/pmvt/cp/getodtrend?city=Jakarta&starttime=${time[0]}%2B07:00&endtime=${time[1]}%2B07:00&mode=${transport}`,
            {},
          )
          .then((res) => {
            resolve(res);
          })
          .catch((err) => {
            resolve(err);
          });
      });
    }
  } catch (error) {
    console.log(error);
    return [];
  }
}

export async function getCountOriginDestination(
  origin,
  destination,
  transport,
  time,
) {
  try {
    return new Promise(async (resolve) => {
      axios
        .get(
          `${BASE_URL_DEV}/pmvt/cp/getdata?city=Jakarta&starttime=${time[0]}%2B07:00&endtime=${time[1]}%2B07:00&mode=${transport}&origin=${origin}&destination=${destination}`,
          {},
        )
        .then((res) => {
          resolve(res);
        })
        .catch((err) => {
          resolve(err);
        });
    });
  } catch (error) {
    console.log(error);
    return [];
  }
}
export async function getDataModeSplit(time) {
  try {
    return new Promise(async (resolve) => {
      axios
        .get(
          `${BASE_URL_DEV}/pmvt/cp/getmodesplit?city=Jakarta&starttime=${time[0]}%2B07:00&endtime=${time[1]}%2B07:00`,
          {},
        )
        .then((res) => {
          resolve(res);
        })
        .catch((err) => {
          resolve(err);
        });
    });
  } catch (error) {
    console.log(error);
    return [];
  }
}
export async function getTravelTime({ origin, destination, transport, time }) {
  try {
    if (origin && destination) {
      return new Promise(async (resolve) => {
        axios
          .get(
            `${BASE_URL_DEV}/pmvt/cp/getodtraveltime?city=Jakarta&starttime=${time[0]}%2B07:00&endtime=${time[1]}%2B07:00&mode=${transport}&origin=${origin[0]}&destination=${destination[0]}`,
            {},
          )
          .then((res) => {
            resolve(res);
          })
          .catch((err) => {
            resolve(err);
          });
      });
    } else {
      // return await data.json()
      return new Promise(async (resolve) => {
        axios
          .get(
            `${BASE_URL_DEV}/pmvt/cp/getodtraveltime?city=Jakarta&starttime=${time[0]}%2B07:00&endtime=${time[1]}%2B07:00&mode=${transport}`,
            {},
          )
          .then((res) => {
            resolve(res);
          })
          .catch((err) => {
            resolve(err);
          });
      });
    }
  } catch (error) {
    console.log(error);
    return [];
  }
}

export async function getPOIFunction(payload, token) {
  //http://api-dev.gaudt.com/hnt/getnearbypois?coordinates=106.822716,-6.201173&radius=250&limit=50&dedupe=1&layers=poi_label
  return new Promise(async (resolve) => {
    axios
      .get(
        `${BASE_URL_DEV}/hnt/getnearbypois?coordinates=${payload.location}&radius=${payload.radius}&limit=${payload.limit}&dedupe=1&layers=poi_label`,
        {},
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
        {},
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

const CITY_BBOX = {
  jakarta: "106.585442,-6.365212,107.368706,-5.946418",
  newYork: "-74.25909,40.477399,-73.700180,40.917577",
  singapore: "103.6057,1.1644,104.0858,1.4705",
  "ind-varanasi": "82.9563,25.2644,83.0741,25.3900",
};

const CITY_BBOX_GOOGLE = {
  jakarta: [106.585442, -6.365212, 107.368706, -5.946418],
  bali: [114.4336, -8.8498, 115.7139, -8.0952],
  singapore: [103.6057, 1.1644, 104.0858, 1.4705],
  "ind-varanasi": [82.9563, 25.2644, 83.0741, 25.39],
  new_york: [-74.2591, 40.4774, -73.7002, 40.9176],
  london: [-0.5104, 51.2868, 0.334, 51.6919],
  manchester: [-2.3276, 53.3444, -2.128, 53.5444],
  hanoi: [105.7334, 20.9, 106.0069, 21.1],
  manila: [120.95, 14.35, 121.2, 14.77],
  kuala_lumpur: [101.55, 3.05, 101.85, 3.3],
  chiyoda: [139.73, 35.67, 139.79, 35.71],
  tokyo: [139.57, 35.52, 139.92, 35.82],
  "tnt-pos": [-61.55, 10.55, -61.35, 10.75],
  global: [103.6057, 1.1644, 104.0858, 1.4705], // fallback singapore
};
export async function getGoogleSuggestionFunction(payload, city = "jakarta") {
  const [minLng, minLat, maxLng, maxLat] =
    CITY_BBOX_GOOGLE[city] ?? CITY_BBOX_GOOGLE.global;

  const locationRestriction = {
    rectangle: {
      low: { latitude: minLat, longitude: minLng },
      high: { latitude: maxLat, longitude: maxLng },
    },
  };

  return new Promise(async (resolve) => {
    axios
      .post(
        `https://places.googleapis.com/v1/places:autocomplete`,
        {
          input: payload.name,
          locationRestriction,
        },
        {
          headers: {
            "Content-Type": "application/json",
            "X-Goog-Api-Key": process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
          },
        },
      )
      .then((res) => resolve(res))
      .catch((err) => resolve(err));
  });
}

export async function getGooglePlaceDetailFunction(placeId) {
  return new Promise(async (resolve) => {
    axios
      .get(`https://places.googleapis.com/v1/places/${placeId}`, {
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
          "X-Goog-FieldMask": "id,displayName,location",
        },
      })
      .then((res) => resolve(res))
      .catch((err) => resolve(err));
  });
}

export async function getDataAccessibilityFunction(payload, city = "jakarta") {
  const bbox = CITY_BBOX[city] ?? CITY_BBOX.jakarta;

  return new Promise(async (resolve) => {
    axios
      .get(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${payload.name}.json?bbox=${bbox}&access_token=${payload.token}`,
      )
      .then((res) => resolve(res))
      .catch((err) => resolve(err));
  });
}
export async function getReverseGeocodingFunction(payload) {
  return new Promise(async (resolve) => {
    axios
      .get(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${payload.location}.json`,
        {
          params: {
            access_token: payload.token,
          },
        },
      )
      .then((res) => resolve(res))
      .catch((err) => resolve(err));
  });
}

export async function getGoodCitySuggestionFunction(payload, city = "jakarta") {
  return new Promise(async (resolve) => {
    axios
      .get(`${BASE_URL_NEW}/goodcity/locations?city=new_york&level=nta`, {})
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}
export async function getNewGoodCitySuggestionFunction(
  city = "new_york",
  level = "nta",
) {
  return new Promise(async (resolve) => {
    axios
      .get(`${BASE_URL_NEW}/goodcity/locations?city=${city}&level=${level}`, {})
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
        {},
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
        `${BASE_URL_DEV}/pmvt/cp/getdata?city=Jakarta&starttime=2023-04-01%2000:00:00%2B07:00&endtime=2023-04-28%2023:59:59%2B07:00&mode=${mode}&limit=12`,
      )
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getGlossaryList(mode = "reports") {
  return new Promise(async (resolve) => {
    axios

      .get(`${BASE_URL_DEV}/${mode}/getglossary?city=Jakarta`, {})

      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getChoroplethDataFunction(levelType, city = "new_york") {
  return new Promise(async (resolve) => {
    // Build base URL
    let url = `${BASE_URL_NEW}/goodcity/score?city=${city}&f=geojson`;

    // Only append `level` if city is NOT kuala_lumpur
    if (levelType !== "no_level_required") {
      url += `&level=${levelType}`;
    }
    axios
      .get(url)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getLocationBoundaryFunction(city = "new_york", location) {
  return new Promise(async (resolve) => {
    const url = `${BASE_URL_NEW}/goodcity/score?city=${city}&location=${encodeURIComponent(
      location,
    )}&f=geojson`;

    axios
      .get(url)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getChoroplethPointDataFunction(
  levelType,
  city = "new_york",
) {
  return new Promise(async (resolve) => {
    // Build base URL
    let url = `${BASE_URL_NEW}/goodcity/score?city=${city}&type=point&f=geojson`;

    // Only append `level` if city is NOT kuala_lumpur
    if (city !== "kuala_lumpur") {
      url += `&level=${levelType}`;
    }
    axios
      .get(url)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getInterventionFuntion() {
  return new Promise(async (resolve) => {
    axios
      .get(`${BASE_URL_DEV}/pmvt/io/getdata2?city=Jakarta&json_id=123`)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getIntervetionList() {
  return new Promise(async (resolve) => {
    axios
      .get(`${BASE_URL_DEV}/pmvt/io/getdata3?city=Jakarta`)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getWalkScoreFunction(lat, lon, address, apiKey) {
  return new Promise(async (resolve) => {
    axios
      .get(
        `${BASE_URL_DEV}/acc/walkscore?address=${encodeURIComponent(
          address,
        )}&lat=${lat}&lon=${lon}&transit=1&bike=1&wsapikey=${apiKey}&f=json`,
      )
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getSearchResultFunction(address, city = "new_york") {
  return new Promise(async (resolve) => {
    axios
      .get(
        `${BASE_URL_NEW}/goodcity/score?city=${city}&location=${encodeURIComponent(
          address,
        )}&f=json`,
      )
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getPOIGoogleMap(payload, apiKey) {
  const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${payload.location}&type=${payload.type}&radius=${payload.radius}&key=${apiKey}`;

  return new Promise(async (resolve) => {
    axios
      .get(url)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getPOICategorySimulationFunction(city = "new_york") {
  return new Promise(async (resolve) => {
    axios
      .get(`${BASE_URL_NEW}/goodcity/poicategories?city=${city}`)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getSimulationAccesibilityScoreFunction(
  coordinate,
  city = "new_york",
) {
  return new Promise(async (resolve) => {
    axios
      .get(
        `${BASE_URL_NEW}/goodcity/score?city=${city}&coordinates=${coordinate}&type=accessibility&f=json`,
      )
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getVersion2SimulationAccesibilityScoreFunction(
  coordinate,
  city = "singapore",
) {
  return new Promise(async (resolve) => {
    axios
      .get(
        `${BASE_URL_NEW}/goodcity/score?city=${city}&coordinates=${coordinate}&radius=400&type=accessibility_${city}&f=json`,
      )
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getNewVersion3SimulationAccesibilityScoreFunction(
  coordinate,
  city = "singapore",
) {
  return new Promise(async (resolve) => {
    axios
      .get(
        `${BASE_URL_NEW}/goodcity/getgapscore?city=${city}&coordinates=${coordinate}&f=json`,
      )
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getPOIIconBuildingSimulation(
  coordinate,
  city = "new_york",
  radius = 800,
) {
  return new Promise(async (resolve) => {
    axios
      .get(
        `${BASE_URL_NEW}/goodcity/score?coordinates=${coordinate}&radius=${radius}&type=accessibility&f=json&city=${city}`,
      )
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

const apiKey = "YOUR_API_KEY";
const location = "latitude,longitude"; // Example: '40.7128,-74.0060' for New York City
const radius = 5000; // Search radius in meters
const type = "restaurant"; // Type of places to search for

export async function getSummaryDetailNewGoodCityFunction(
  location,
  city = "new_york",
) {
  const encodedLocation = encodeURIComponent(location);
  return new Promise(async (resolve) => {
    axios
      .get(
        `${BASE_URL_NEW}/goodcity/score?city=${city}&location=${encodedLocation}&f=json`,
      )
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postSimulationFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW}/goodcity/getgapscore`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postVaranasiSimulation(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW}/goodcity/simscore_v2`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postReachabilityFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW3}/haz/servicearea`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getProptechListDropdownFunction(location) {
  return new Promise(async (resolve) => {
    axios
      .get(`${BASE_URL_DEV}/proptech/usecase?city=${location}`)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getSDKNudgeListFunction(location) {
  return new Promise(async (resolve) => {
    axios
      .get(`${BASE_URL_DEV}/nudge/usecase?city=${location}`)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getDRTListFunction(location) {
  return new Promise(async (resolve) => {
    axios
      .get(`${BASE_URL_DEV}/drt/usecase?city=${location}`)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getHAZListFunction(location = "tnt-pos") {
  return new Promise(async (resolve) => {
    axios
      .get(`${BASE_URL_DEV}/haz/usecase?city=${location}`)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getActivityDensityFunction(payload) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_DENSITY}/pmvt/getactivitydensity`, payload, {
        headers: {
          "Content-Type": "application/json",
        },
      })
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getPoiActivityDensityFunction(payload) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_DENSITY}/pmvt/get_activitydensity_per_poi`, payload, {
        headers: {
          "Content-Type": "application/json",
        },
      })
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postUploadFileCSVFunction(payload) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_DENSITY}/pmvt/upload_dataset`, payload)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getTableCSVDataFunction(payload) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_DENSITY}/pmvt/get_csv_data`, payload)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getAnalyzeButtonFunction(payload) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_DENSITY}/pmvt/getgeojson_from_query`, payload)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getAmenitiesdemandFunction(payload) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW}/goodcity/getamenitiesdemand`, payload, {
        headers: {
          "Content-Type": "multipart/form-data", // Let Axios set the boundary
        },
      })
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getAmenitiesSubCategoryFunction(payload) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW}/goodcity/getamenities_subcategory`, payload, {
        headers: {
          "Content-Type": "multipart/form-data", // Let Axios set the boundary
        },
      })
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getAmenitiesGapFunction(payload) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW}/goodcity/getdemandgap`, payload, {
        headers: {
          "Content-Type": "multipart/form-data", // Let Axios set the boundary
        },
      })
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postRouteDiversionFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW3}/haz/routediversion`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getMultiModalAccessFunctions(payload) {
  return new Promise(async (resolve) => {
    axios
      .get(
        `${BASE_URL_DEV}/hnt/getisochrone?mode=${payload.mode}&coordinates=${payload.location}&contours_minutes=${payload.time}&polygons=true&denoise=1`,
      )
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getStoredPOIFunction(payload) {
  return new Promise(async (resolve) => {
    axios
      .get(
        `${BASE_URL_NEW}/goodcity/getstoredpois?city=${payload.city}&radius=${payload.radius}&coordinates=${payload.location}`,
      )
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getUserGuideFunction(city, dashboard, f = "pdf") {
  return new Promise(async (resolve) => {
    axios
      .get(`${BASE_URL_NEW}/goodcity/userguide`, {
        params: { city, dashboard, f },
      })
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postSpaceSyntaxFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW3}/urban/spacesyntax`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postRoutePlannerAlternatifeFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW3}/nkroute_v2`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postRoutePlannerAlternatifeFunctionV3(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW3}/nkroute_v3`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getDescriptionAmenitiesAccessFunction(
  city = "singapore",
  page = "amenities-access",
) {
  return new Promise(async (resolve) => {
    axios
      .get(
        `${BASE_URL_NEW}/goodcity/placeholder?dashboard=${page}&city=${city}`,
      )
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getSimulationVaranasiOnlyScoreFunction(
  location = "id_644",
  city = "singapore",
) {
  return new Promise(async (resolve) => {
    axios
      .get(
        `${BASE_URL_NEW}/goodcity/score?city=${city}&location=${location}&f=geojson`,
      )
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postCrowdFlowRateFunction(payload) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_DENSITY2}/crowd/flow_rate`, payload, {
        headers: {
          "Content-Type": "multipart/form-data", // Let Axios set the boundary
        },
      })
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getTravelModeCrowdFlowFunction() {
  return new Promise(async (resolve) => {
    axios
      .get(`${BASE_URL_DENSITY2}/crowd/retrieve_travel_mode`)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postCrowdVelocityFunction(payload) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_DENSITY2}/crowd/velocity`, payload, {
        headers: {
          "Content-Type": "multipart/form-data", // Let Axios set the boundary
        },
      })
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postCrowdDensityFunction(payload) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_DENSITY2}/crowd/density`, payload, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postCrowdPressureFunction(payload) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_DENSITY2}/crowd/pressure`, payload, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postThroughputeffFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW3}/throughputeff`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}
export async function postCrowdShockWaveFunction(payload) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_DENSITY2}/crowd/shockwave `, payload, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postThroughputEfficiencyFunction(payload) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_DENSITY2}/crowd/throughput_efficiency `, payload, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getUserFilterParameter(payload) {
  try {
    const res = await axios.post(
      `${BASE_URL_DENSITY2}/crowd/retrieve_user_filters_parameters`,
      payload,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    );
    return res;
  } catch (err) {
    return err;
  }
}

export async function getRoadGeometryFunction(roadName) {
  return new Promise(async (resolve) => {
    axios
      .get(`${BASE_URL_DENSITY2}/crowd/road_geometry`, {
        params: { road_name: roadName },
      })
      .then((res) => resolve(res))
      .catch((err) => resolve(err));
  });
}

export async function getUserIDFunction() {
  return new Promise(async (resolve) => {
    axios
      .get(`${BASE_URL_DENSITY2}/crowd/generate_user_id`)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getCrowdRoadNameFunctions() {
  return new Promise(async (resolve) => {
    axios
      .get(`${BASE_URL_DENSITY2}/crowd/road_names`)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function getOutlineVaranasiMapFunction() {
  return new Promise(async (resolve) => {
    axios
      .get(
        `${BASE_URL_NEW}/goodcity/score?city=ind-varanasi&level=outer&f=geojson`,
      )
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postHazardBoundaryFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW3}/haz/hazard_boundary`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postRailRouteFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW3}/haz/railroute`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postRailStopFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW3}/haz/railstop`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}
export async function postRailBufferFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW3}/haz/rail_buffer`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postElevationFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW3}/haz/elevation`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postStationProfileFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW3}/haz/station_profile`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postHazardStatsFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW3}/haz/hazard_stats`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postHazardStationLevelsFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW3}/haz/hazard_station_levels`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postFloodRainFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW3}/haz/floodrain`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postRidershipFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW3}/haz/ridership`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}
export async function postExposureStatsFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW3}/haz/exposure_stats`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postExposureStationLevelsFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW3}/haz/exposure_station_levels`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}
export async function postPopulationFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW3}/haz/population`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postVulnerabilityStatsFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW3}/haz/vulnerability_stats`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}
export async function postVulnerabilityStationLevelsFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW3}/haz/vulnerability_station_levels`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postIntegratedStatsFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW3}/haz/integrated_stats`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postIntegratedStationLevelsFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_NEW3}/haz/integrated_station_levels`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

//FOR REPORT CROWD FLOW

export async function postAverageMetricsFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_DENSITY2}/report/average_metrics`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postSpeedDistributionFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_DENSITY2}/report/speed_distribution`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postRoadRiskRankingByNameFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_DENSITY2}/report/road_risk_ranking_by_name`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postRoadRiskRankingMapFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(`${BASE_URL_DENSITY2}/report/road_risk_ranking`, param)
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postRoadReportLabelFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(
        `${BASE_URL_DENSITY2}/report/road_report_label`,
        param,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      )
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postRoadReportRiskDetailByNameFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(
        `${BASE_URL_DENSITY2}/report/road_report_risk_detail_by_name`,
        param,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      )
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}

export async function postRoadReportRiskTimeDayByNameFunction(param) {
  return new Promise(async (resolve) => {
    axios
      .post(
        `${BASE_URL_DENSITY2}/report/road_report_risk_timeday_by_name`,
        param,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      )
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        resolve(err);
      });
  });
}
