export const getClusterDistribution = async (a) => {
  try {
    const res = await fetch(
      `https://api-dev.gaudt.com/pmvt/ad/getclusterdistribution?city=Jakarta`
    )
    const data = await res.json()
    return data
  } catch (error) {
    console.log(error)
  }
}
