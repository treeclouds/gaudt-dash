import DateObject from "react-date-object"
import { atom } from "recoil"

// trend env
export const timeenvHour1 = atom({
  key: "timeenvHour1",
  default: new DateObject("2023/01/01"),
})
export const timeenvHour2 = atom({
  key: "timeenvHour2",
  default: new DateObject("2023/01/01"),
  // default: undefined,
})
export const timeenvWeek1 = atom({
  key: "timeenvWeek1",
  default: [new DateObject("2023/01/01"), new DateObject("2023/01/07")],
})
export const timeenvWeek2 = atom({
  key: "timeenvWeek2",
  default: [new DateObject("2023/01/02"), new DateObject("2023/01/08")],
})
export const timeenvMonth1 = atom({
  key: "timeenvMonth1",
  default: undefined,
})
export const timeenvMonth2 = atom({
  key: "timeenvMonth2",
  default: undefined,
})

export const compareEnv = atom({
  key: "compareEnv",
  default: { compare: true, showCompareDate: false },
})

//forecast env
