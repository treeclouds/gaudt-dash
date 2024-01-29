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

export const getTripChain = async ({ time1, time2, viewport,distance, result }) => {
  // const res = await fetch("https://api.gaudt.com/pmvt/ad/gettripchain2?city=Jakarta&coordinates=106.82289418760786,-6.191863916599827&radius=500&starttime=2023-02-27%2000:00:00%2B07:00&endtime=2023-03-05%2023:59:59%2B07:00&node=poi,transport")
  try {
    const res = await fetch(
      `https://api.gaudt.com/pmvt/ad/gettripchain2?city=Jakarta&coordinates=${viewport.longitude},${viewport.latitude}&radius=${distance}&starttime=${time1}%2B07:00&endtime=${time2}%2B07:00&node=${result}`
    )
    console.log( `https://api.gaudt.com/pmvt/ad/gettripchain2?city=Jakarta&coordinates=${viewport.longitude},${viewport.latitude}&radius=${distance}&starttime=${time1}%2B07:00&endtime=${time2}%2B07:00&node=${result}`)
    const data = await res.json()
    return data
  } catch (error) {
    console.log("error diagram", error)
  }
}
