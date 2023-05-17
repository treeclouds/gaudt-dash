import DateRangePicker from 'rsuite/DateRangePicker';
export const DateRange = ({size, format}) => {
    return (
        <DateRangePicker
            showOneCalendar
            format={format}
            size={size}
            placeholder="7 May - 30 May" 
        />
    );
}