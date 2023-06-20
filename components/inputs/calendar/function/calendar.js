import dayjs from "dayjs";

export const generateDate = (
	month = dayjs().month(),
	year = dayjs().year()
) => {
	const firstDateOfMonth = dayjs().year(year).month(month).startOf("month");
	const lastDateOfMonth = dayjs().year(year).month(month).endOf("month");
	const arrayOfDate = [];
    let tempTotal = 0;
    let tempArr = [];
	// create prefix date
	for (let i = 0; i < firstDateOfMonth.day(); i++) {
		const date = firstDateOfMonth.day(i);
        tempTotal += 1;
        tempArr.push({
            id: tempTotal,
			currentMonth: false,
			date,
            today: false,
		});
        if (tempArr.length === 7)
        {
            arrayOfDate.push(tempArr);
            tempArr = []
        }
	}

	// generate current date
	for (let i = firstDateOfMonth.date(); i <= lastDateOfMonth.date(); i++) {
        tempTotal += 1;
        tempArr.push({
            id: tempTotal,
			currentMonth: true,
			date: firstDateOfMonth.date(i),
			today:
				firstDateOfMonth.date(i).toDate().toDateString() ===
				dayjs().toDate().toDateString(),
		});
        if (tempArr.length === 7)
        {
            arrayOfDate.push(tempArr);
            tempArr = []
        }
	}

	const remaining = 42 - tempTotal;

	for (
		let i = lastDateOfMonth.date() + 1;
		i <= lastDateOfMonth.date() + remaining;
		i++
	) {
        tempTotal += 1;
        tempArr.push({
            id: tempTotal,
			currentMonth: false,
			date: lastDateOfMonth.date(i),
            today: false,
		});
        if (tempArr.length === 7)
        {
            arrayOfDate.push(tempArr);
            tempArr = []
        }
	}
	return arrayOfDate;
};

export const months = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December",
];

export const simpleMonths = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec",
];
