export const MonitorTable = (page) => {
    console.log(30/5)
  const data = [
    { streetName: "Kalideres", perHour: 20000, status: "down" },
    { streetName: "Kalideres", perHour: 20000, status: "up" },
    { streetName: "Kalideres", perHour: 20000, status: "up" },
    { streetName: "Kalideres", perHour: 20000, status: "up" },
    { streetName: "Kalideres", perHour: 20000, status: "down" },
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
