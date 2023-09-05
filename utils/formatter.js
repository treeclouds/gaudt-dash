export function formatCurrency(_price) {
  let val = (_price / 1).toFixed(0).replace(".", ",");
  const result = "Rp" + val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return result;
}

export function formatSubstring(_str, _total) {
  if (_str.length <= 16) {
    return `${_str.substring(0,_total)}`
  } else {
    return `${_str.substring(0,_total)}..`
  }
 
}