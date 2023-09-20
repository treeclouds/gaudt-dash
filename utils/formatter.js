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
export function formatNumber(num, precision = 2) {
  const map = [
    { suffix: 'T', threshold: 1e12 },
    { suffix: 'B', threshold: 1e9 },
    { suffix: 'M', threshold: 1e6 },
    { suffix: 'K', threshold: 1e3 },
    { suffix: '', threshold: 1 },
  ];

  const found = map.find((x) => Math.abs(num) >= x.threshold);
  if (found) {
    const formatted = (num / found.threshold).toFixed(precision) + found.suffix;
    return formatted;
  }

  return num;
}