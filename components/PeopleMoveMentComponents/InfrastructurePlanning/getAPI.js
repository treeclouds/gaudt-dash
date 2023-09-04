export const getDwellTimeMedian = async (a) => {
  try {
    const res = await fetch(
      `https://api-dev.gaudt.com/pmvt/ip/getdwelltime?city=Jakarta&starttime=2023-04-01%2000:00:00%2B07:00&endtime=2023-04-28%2000:00:00%2B07:00&mode=TJ&sort=asc`
    )
    const data = await res.json()
    return data
  } catch (error) {
    console.log("error getDwellTime", error)
  }
}
export const getDwellTimeBreakdown = async (a) => {
  try {
    const res = await fetch(
      `https://api-dev.gaudt.com/pmvt/ip/getdwelltime?city=Jakarta&starttime=2023-04-01%2000:00:00%2B07:00&endtime=2023-04-28%2000:00:00%2B07:00&mode=TJ&sort=asc&aggregate=false`
    )
    const data = await res.json()
    return data
  } catch (error) {
    console.log("error getDwellTime", error)
  }
}
export const getTFFMedian = async (a) => {
  try {
    const res = await fetch(
      `https://api-dev.gaudt.com/pmvt/ip/gettransferflow?city=Jakarta&starttime=2023-04-01%2000:00:00%2B07:00&endtime=2023-04-28%2000:00:00%2B07:00&mode=TJ&origin=HALTE%20ADAM%20MALIK%20-%20BRT&sort=asc`
    )
    const data = await res.json()
    return data
  } catch (error) {
    console.log("error getDwellTime", error)
  }
}

export const getTFFBreakdown = async (a) => {
  try {
    const res = await fetch(
      `https://api-dev.gaudt.com/pmvt/ip/gettransferflow?city=Jakarta&starttime=2023-04-01%2000:00:00%2B07:00&endtime=2023-04-28%2000:00:00%2B07:00&mode=TJ&origin=HALTE%20ADAM%20MALIK%20-%20BRT&sort=asc&aggregate=false`
    )
    const data = await res.json()
    return data
  } catch (error) {
    console.log("error getDwellTime", error)
  }
}
