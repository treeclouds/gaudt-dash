export function formatCurrency(_price) {
    let val = (_price / 1).toFixed(0).replace(".", ",")
    const result = "Rp" + val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")
    return result
  }