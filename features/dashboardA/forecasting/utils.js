export const findTodayIndex = (timeArray) => {
	const today = new Date();
	for (let i = 0; i < timeArray.length; i++) {
	  const apiDate = new Date(timeArray[i]);
	  if (
	    today.getDate() === apiDate.getDate() &&
	    today.getMonth() === apiDate.getMonth() &&
	    today.getFullYear() === apiDate.getFullYear()
	  ) {
	    return i;
	  }
	}
	return -1;
      };
      
export const formatTodayShortTime = (time, todayIndex) => {
	for (let i = 0; i < time.length; i++) {
	  let dayCount;
	  if (i < todayIndex) {
	    dayCount = todayIndex - i;
	    time[i] = `D-${dayCount}`;
	  } else if (i === todayIndex) {
	    time[i] = 'Today';
	  } else {
	    dayCount = i - todayIndex;
	    time[i] = `D+${dayCount}`;
	  }
	}
	return time;
      }
      