export function calculateAge(birthDayDDMMYYYY: string, reference: Date = new Date()): number {
  const match = /^(\d{2})-(\d{2})-(\d{4})$/.exec(birthDayDDMMYYYY);
  if (!match) {
    throw new Error(`Invalid birthDay format: "${birthDayDDMMYYYY}". Expected DD-MM-YYYY.`);
  }
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);

  const birth = new Date(year, month - 1, day);
  if (birth.getDate() !== day || birth.getMonth() !== month - 1 || birth.getFullYear() !== year) {
    throw new Error(`Invalid birthDay: "${birthDayDDMMYYYY}" is not a real date.`);
  }
  if (birth.getTime() > reference.getTime()) {
    throw new Error(`birthDay "${birthDayDDMMYYYY}" is in the future.`);
  }

  let age = reference.getFullYear() - year;
  const monthDiff = reference.getMonth() - (month - 1);
  const dayDiff = reference.getDate() - day;
  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
    age -= 1;
  }
  return age;
}
