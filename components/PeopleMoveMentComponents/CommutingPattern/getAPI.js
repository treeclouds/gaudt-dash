const domain = "api"
const mode = "MRT"

export const getLocations = async (a, mode="MRT") => {
  try {
    const res = await fetch(
      `https://${domain}.gaudt.com/pmvt/cp/getlocations?city=Jakarta&mode=${mode}`
    )
    const data = await res.json()
    return data
  } catch (error) {
    console.log(error)
  }
}
export const getTotalTrip = async ({ origin, destination, mode='MRT' }) => {
  try {
    const res = await fetch(
      `https://${domain}.gaudt.com/pmvt/cp/getdata?city=Jakarta&starttime=2023-04-01%2000:00:00%2B07:00&endtime=2023-04-28%2023:59:59%2B07:00&mode=${mode}&origin=${origin}&destination=${destination}&sort=desc&f=flow`
    )
    const data = await res.json()
    return data
  } catch (error) {
    console.log(error)
  }
}

export const getOriginDestinations = async () => {
  try {
    const res = await fetch(`/getdatacommutingpattern.json`)
    const data = await res.json()
    return data
  } catch (error) {
    console.log(error)
  }
}

export const getODTRend = async ({ ODC }) => {
  try {
    const res1 = await fetch(
      `https://${domain}.gaudt.com/pmvt/cp/getodtrend?city=Jakarta&starttime=2023-04-01%2000:00:00%2B07:00&endtime=2023-04-28%2023:59:59%2B07:00&mode=TJ`
    )

    const res2 = await fetch(
      `https://${domain}.gaudt.com/pmvt/cp/getodtrend?city=Jakarta&starttime=2023-04-01%2000:00:00%2B07:00&endtime=2023-04-28%2023:59:59%2B07:00&mode=TJ&origin=${ODC[1]}&destination=${ODC[3]}`
    )

    const data1 = await res1.json()
    const data2 = await res2.json()
    return { data1: data1, data2: data2 }
  } catch (error) {
    console.log(error)
  }
}

export const getODTravelTime = async ({ ODC, jakarta }) => {
  try {
    const res =
      jakarta === true
        ? await fetch(
            `https://${domain}.gaudt.com/pmvt/cp/getodtraveltime?city=Jakarta&starttime=2023-04-01%2000:00:00%2B07:00&endtime=2023-04-28%2023:59:59%2B07:00&mode=TJ`
          )
        : await fetch(
            `https://${domain}.gaudt.com/pmvt/cp/getodtraveltime?city=Jakarta&starttime=2023-04-01%2000:00:00%2B07:00&endtime=2023-04-28%2023:59:59%2B07:00&mode=TJ&origin=${ODC[1]}&destination=${ODC[3]}`
          )

    const data = await res.json()
    return data
  } catch (error) {
    console.log(error)
  }
}

export const getModeSplit = async ({ ODC }) => {
  try {
    const res = await fetch(
      `https://${domain}.gaudt.com/pmvt/cp/getmodesplit?city=Jakarta&starttime=2023-04-01%2000:00:00%2B07:00&endtime=2023-04-28%2023:59:59%2B07:00&origin=${ODC[1]}&destination=${ODC[3]}`
    )

    const data = await res.json()
    return data
  } catch (error) {
    console.log(error)
  }
}

export const getGeoJson = async () => {
  try {
    const res = await fetch(
      `https://${domain}.gaudt.com/pmvt/cp/getdata?city=Jakarta&starttime=2023-04-01%2000:00:00%2B07:00&endtime=2023-04-28%2023:59:59%2B07:00&mode=MRT&f=flow`
    )

    const data = await res.json()
    return data
  } catch (error) {
    console.log(error)
  }
}
