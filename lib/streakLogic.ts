export function calculateStats(dates: string[]) {
  if (dates.length === 0) {
    return {
      currentStreak: 0,
      totalDays: 0,
      lastStudied: "Not yet"
    };
  }

  const sortedDates = dates.sort();
  const totalDays = sortedDates.length;
  const lastStudied = sortedDates[sortedDates.length - 1];

  let streak = 1;

  for (let i = sortedDates.length - 1; i > 0; i--) {
    const current = new Date(sortedDates[i]);
    const previous = new Date(sortedDates[i - 1]);

    const diff =
      (current.getTime() - previous.getTime()) /
      (1000 * 60 * 60 * 24);

    if (diff === 1) {
      streak++;
    } else {
      break;
    }
  }

  return {
    currentStreak: streak,
    totalDays,
    lastStudied
  };
}