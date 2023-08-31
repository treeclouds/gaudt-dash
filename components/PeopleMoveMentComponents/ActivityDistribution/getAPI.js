export const getClusterDistribution = async (a) => {
  try {
    const res = await fetch(
      `https://api-dev.gaudt.com/pmvt/ad/getclusterdistribution?city=Jakarta`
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
      `https://api-dev.gaudt.com/pmvt/ad/getpersonagroups?city=Jakarta`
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
      `https://api-dev.gaudt.com/pmvt/ad/gettrippurpose?city=Jakarta`
    )
    const data = await res.json()
    return data
  } catch (error) {
    console.log("error persona groups", error)
  }
}

export const getActivityDiagram = async () => {
  try {
    const res = await fetch(
      `https://api-dev.gaudt.com/pmvt/ad/getactivitydiagram?city=Jakarta`
    )
    const data = await res.json()
    return data
  } catch (error) {
    console.log("error diagram", error)
  }
}

export const getSankeyChart = async () => {
  try {
    const res = await fetch(
      `https://api-dev.gaudt.com/pmvt/ad/getactivitydiagram?city=Jakarta`
    )
    const data = await res.json()
    return data
  } catch (error) {
    console.log("error diagram", error)
  }
}
