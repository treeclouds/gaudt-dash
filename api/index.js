export async function fetchData() {
  const res = await fetch(
    "http://api-dev.gaudt.com/tcnf/livetraffic?city=Jakarta&location=all"
  )
  const data = await res.json()
  return data
}

//MApAlternative, Traffic Policy
export const fetchData2 = async () => {
  try {
    const res = await fetch(
      `http://api-dev.gaudt.com/tcnf/getlocations?city=Jakarta`
    )
    if (!res.ok) {
      throw new Error("Failed to fetch data")
    } else {
      const data = await res.json()
      const getloc = []
      data.locations.map((result) =>
        getloc.push({
          label: result.name,
          value: result.name,
          directions: result.directions,
        })
      )
      return getloc.filter((a) => a.directions !== "unknown")
    }
  } catch (error) {
    console.log("eroor di", error)
  }
}

//Traffic Policy, filter, map
export const liveTraffic = async () => {
  try {
    const res = await fetch(
      "http://api-dev.gaudt.com/tcnf/livetraffic?city=Jakarta&location=all"
    )
    const data = await res.json()
    return data
  } catch (error) {
    console.log(error)
  }
}

//Congestion Trend
export const getEchartsData = async (starttime, endtime) => {
  try {
    const res = await fetch(
      `http://api-dev.gaudt.com/tcnf/getdata?location=Balikpapan&direction=all&starttime=2023-02-01%2012:00:00%2B07:00&endtime=2023-02-03%2010:35:20%2B07:00&type=vol&period=hour`
    )
    const data = await res.json()
    return data
  } catch (error) {
    console.log(error)
  }
}
