import moment from 'moment';

export const getDaysArray = (start: number, end: number) => {
  const startDate = moment.unix(start);
  const endDate = moment.unix(end);
  let days = [];
  const numberOfDays = endDate.diff(startDate, 'days');

  for (let i = 0; i <= numberOfDays; i++) {
    const day = startDate.clone().add(i, 'days');
    days.push({
      day,
      isWeekend: [0, 6].includes(day.day()),
      isToday: day.isSame(moment(), 'day'),
    });
  }
  return days;
};
