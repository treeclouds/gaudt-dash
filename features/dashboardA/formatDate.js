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

export function getDate(init) {
  // Step 1: Parse the initial date string
  var parsedDate = new Date(init)

  // Step 2: Format the parsed date
  var formattedDate =
    parsedDate.toISOString().split("T")[0] +
    " " +
    parsedDate.toISOString().split("T")[1].split(".")[0]

  // Step 3: Extract the timezone offset
  var timezoneOffset = parsedDate.getTimezoneOffset()

  // Step 4: Format the timezone offset
  var timezoneOffsetFormatted =
    (timezoneOffset < 0 ? "+" : "-") +
    ("0" + Math.floor(Math.abs(timezoneOffset) / 60)).slice(-2) +
    ":" +
    ("0" + (Math.abs(timezoneOffset) % 60)).slice(-2)

  // Step 5: Concatenate the formatted date and timezone offset
  var finalResult = formattedDate + " " + timezoneOffsetFormatted

  return finalResult
}

export function getDate2(params) {
  const input = params
  const date = new Date(input)
  const year = date.getFullYear()
  const month = `0${date.getMonth() + 1}`.slice(-2)
  const day = `0${date.getDate()}`.slice(-2)
  const hours = `0${date.getHours()}`.slice(-2)
  const minutes = `0${date.getMinutes()}`.slice(-2)
  const seconds = `0${date.getSeconds()}`.slice(-2)
  const formattedDate = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
  return formattedDate
}
