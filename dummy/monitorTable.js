export const MonitorTable = (page, dataTable) => {
  const data = [
    { streetName: "Kalideres", perHour: 20000, status: "down" },
    { streetName: "TB Simatupang", perHour: 20000, status: "up" },
    { streetName: "MH Thamrin", perHour: 20000, status: "up" },
    { streetName: "Gatot Subroto", perHour: 20000, status: "up" },
    { streetName: "Sudirman", perHour: 20000, status: "down" },
    { streetName: "Kalideres", perHour: 20000, status: "up" },
    { streetName: "Kalideres", perHour: 20000, status: "up" },
    { streetName: "Kalideres", perHour: 20000, status: "up" },
    { streetName: "Kalideres", perHour: 20000, status: "down" },
    { streetName: "Kalideres", perHour: 20000, status: "down" },
  ]
  if (page == 1) {
    return data.slice(0, 5)
  } else {
    return data.slice(5, 10)
  }
}
