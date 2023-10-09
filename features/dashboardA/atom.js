import DateObject from "react-date-object"
import { atom } from "recoil"

//speed
export const timespeedHour1 = atom({
  key: "timespeedHour1",
  default: new DateObject("2023/01/01"),
})
export const timespeedHour2 = atom({
  key: "timespeedHour2",
  default: new DateObject("2023/01/02"),
})
export const timespeedWeek1 = atom({
  key: "timespeedWeek1",
  default: [new DateObject("2023/01/01"), new DateObject("2023/01/01").add(6, "day")],
})
export const timespeedWeek2 = atom({
  key: "timespeedWeek2",
  default: [new DateObject("2023/01/02"), new DateObject("2023/01/02").add(6, "day")],
})
export const timespeedMonth1 = atom({
  key: "timespeedMonth1",
  default: undefined,
})
export const timespeedMonth2 = atom({
  key: "timespeedMonth2",
  default: undefined,
})

//cost
export const timecostMonth1 = atom({
  key: "timecostMonth1",
  default: undefined,
})
export const timecostMonth2 = atom({
  key: "timecostMonth2",
  default: undefined,
})
export const timecostYear1 = atom({
  key: "timecostYear1",
  default: undefined,
})
export const timecostYear2 = atom({
  key: "timecostYear2",
  default: undefined,
})

//volume
export const timevolumeHour1 = atom({
  key: "timevolumeHour1",
  default: new DateObject("2023/01/01"),
})
export const timevolumeHour2 = atom({
  key: "timevolumeHour2",
  default: new DateObject("2023/01/02"),
})
export const timevolumeWeek1 = atom({
  key: "timevolumeWeek1",
  default: [new DateObject("2023/01/01"), new DateObject("2023/01/01").add(6, "day")],
})
export const timevolumeWeek2 = atom({
  key: "timevolumeWeek2",
  default: [new DateObject("2023/01/02"), new DateObject("2023/01/02").add(6, "day")],
})
export const timevolumeMonth1 = atom({
  key: "timevolumeMonth1",
  default: undefined,
})
export const timevolumeMonth2 = atom({
  key: "timevolumeMonth2",
  default: undefined,
})
