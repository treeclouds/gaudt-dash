export function formatDate(timestamp) {
  const date = new Date(timestamp)
  const options = {
    hour: "numeric",
    minute: "numeric",
    hour12: true,
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }

  return new Intl.DateTimeFormat("en-US", options).format(date)
}
