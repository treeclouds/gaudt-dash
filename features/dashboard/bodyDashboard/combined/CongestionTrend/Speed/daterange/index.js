import DateRangePicker from "rsuite/DateRangePicker"
export const DateRange = ({ size, format }) => {
  return (
    <DateRangePicker
      style={{ width: "100%" }}
      showOneCalendar
      format={format}
      size={size}
      placeholder="7 May - 30 May"
      onChange={(data) => console.log(data)}
    />
  )
}
