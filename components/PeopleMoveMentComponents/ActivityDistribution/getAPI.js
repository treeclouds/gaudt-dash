export const getClusterDistribution = async (a) => {
  try {
    const res = await fetch(
      `https://api.gaudt.com/pmvt/ad/getclusterdistribution?city=Jakarta`
    )
    const data = await res.json()
    return data
  } catch (error) {
    console.log("error cluster distribution", error)
  }
}

export const getPersonaGroups = async () => {
  try {
    const res = await fetch(
      `https://api.gaudt.com/pmvt/ad/getpersonagroups?city=Jakarta`
    )
    const data = await res.json()
    return data
  } catch (error) {
    console.log("error persona groups", error)
  }
}

export const getTripPurpose = async () => {
  try {
    const res = await fetch(
      `https://api.gaudt.com/pmvt/ad/gettrippurpose?city=Jakarta`
    )
    const data = await res.json()
    return data
  } catch (error) {
    console.log("error persona groups", error)
  }
}

export const getActivityDiagram = async ({ cluster }) => {
  try {
    const res = await fetch(
      `https://api.gaudt.com/pmvt/ad/getactivitydiagram?city=Jakarta&cluster=${cluster}`
    )
    const data = await res.json()
    return data
  } catch (error) {
    console.log("error diagram", error)
  }
}

export const getTripChain = async ({ time1, time2 }) => {
  try {
    const res = await fetch(
      `https://api.gaudt.com/pmvt/ad/gettripchain?city=Jakarta&starttime=${time1}%2B07:00&endtime=${time2}%2B07:00&node=poi,transport`
    )
    const data = await res.json()
    return data
  } catch (error) {
    console.log("error diagram", error)
  }
}
