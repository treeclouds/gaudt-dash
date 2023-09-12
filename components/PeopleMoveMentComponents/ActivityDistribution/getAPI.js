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
  console.log("tes", cluster)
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

// export const getSankeyChart = async () => {
//   try {
//     const res = await fetch(
//       `https://api.gaudt.com/pmvt/ad/getactivitydiagram?city=Jakarta`
//     )
//     const data = await res.json()
//     return data
//   } catch (error) {
//     console.log("error diagram", error)
//   }
// }

export const getTripChain = async () => {
  try {
    const res = await fetch(
      `https://api.gaudt.com/pmvt/ad/gettripchain?city=Jakarta&starttime=2023-02-27%2000:00:00%2B07:00&endtime=2023-03-05%2023:59:59%2B07:00&node=poi,transport`
    )
    const data = await res.json()
    return data
  } catch (error) {
    console.log("error diagram", error)
  }
}
