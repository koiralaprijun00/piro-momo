import NepaliDate from 'nepali-date-converter';

export type CalendarDate = { year: number; month: number; day: number };

export function kathmanduDate(now: Date): CalendarDate {
  const local = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kathmandu', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(now);
  const number = (key: string) => Number(local.find(part => part.type === key)?.value);
  return { year: number('year'), month: number('month'), day: number('day') };
}

export function numericDate({ year, month, day }: CalendarDate) {
  return [year, month, day].map(value => String(value).padStart(2, '0')).join('-');
}

export function monthBounds(year: number, bs: boolean) {
  return {
    first: !bs && year === 1943 ? 4 : 1,
    last: !bs && year === 2034 ? 4 : 12,
  };
}

const bsMonthDays = new Map<number, number>();

export function dayBounds(year: number, month: number, bs: boolean) {
  if (!bs) {
    return {
      first: year === 1943 && month === 4 ? 14 : 1,
      last: year === 2034 && month === 4 ? 13 : new Date(Date.UTC(year, month, 0)).getUTCDate(),
    };
  }
  // BS months vary from 29 to 32 days. Day zero of the next month
  // is the final day of this one, except beyond the library's last year.
  const key = year * 100 + month;
  let last = bsMonthDays.get(key);
  if (!last) {
    last = year === 2090 && month === 12 ? 30 : new NepaliDate(year, month, 0).getDate();
    bsMonthDays.set(key, last);
  }
  return { first: 1, last };
}

export function clampDate(date: CalendarDate, bs: boolean) {
  const months = monthBounds(date.year, bs);
  const month = Math.min(months.last, Math.max(months.first, date.month));
  const days = dayBounds(date.year, month, bs);
  return { year: date.year, month, day: Math.min(days.last, Math.max(days.first, date.day)) };
}

/** 1 Baisakh 2000 BS = April 14, 1943. */
const BS_EPOCH = Date.UTC(1943, 3, 14);
const DAY_MS = 86_400_000;

export function convertDate(input: CalendarDate, bs: boolean) {
  const { year, month, day } = input;
  if (year < (bs ? 2000 : 1943) || year > (bs ? 2090 : 2034) ||
      numericDate(clampDate(input, bs)) !== numericDate(input)) return null;

  // Count whole days in UTC: a visitor's own time zone can never move the date.
  let days = bs ? day - 1 : (Date.UTC(year, month - 1, day) - BS_EPOCH) / DAY_MS;
  let y = 2000;
  let m = 1;
  if (bs) {
    for (; y < year || m < month; m === 12 ? (y++, (m = 1)) : m++) days += dayBounds(y, m, true).last;
  } else {
    for (let last = 0; days >= (last = dayBounds(y, m, true).last); m === 12 ? (y++, (m = 1)) : m++) days -= last;
    return { ad: input, bs: { year: y, month: m, day: days + 1 } };
  }
  const ad = new Date(BS_EPOCH + days * DAY_MS);
  return { ad: { year: ad.getUTCFullYear(), month: ad.getUTCMonth() + 1, day: ad.getUTCDate() }, bs: input };
}

const WEEKDAYS = {
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  np: ['आइतबार', 'सोमबार', 'मंगलबार', 'बुधबार', 'बिहीबार', 'शुक्रबार', 'शनिबार'],
};

export const BS_MONTHS = {
  en: ['Baisakh', 'Jestha', 'Ashadh', 'Shrawan', 'Bhadra', 'Ashwin', 'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra'],
  np: ['वैशाख', 'जेठ', 'असार', 'साउन', 'भदौ', 'असोज', 'कात्तिक', 'मंसिर', 'पुस', 'माघ', 'फागुन', 'चैत'],
};

export const AD_MONTHS = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  np: ['जनवरी', 'फेब्रुअरी', 'मार्च', 'अप्रिल', 'मे', 'जुन', 'जुलाई', 'अगस्ट', 'सेप्टेम्बर', 'अक्टोबर', 'नोभेम्बर', 'डिसेम्बर'],
};

export const nepaliDigits = (value: string | number) =>
  String(value).replace(/\d/g, (d) => '०१२३४५६७८९'[Number(d)]);

/** "7 Poush 2083" / "७ पुस २०८३". Own month names, so server and browser always agree. */
export function shortDate({ year, month, day }: CalendarDate, bs: boolean, np: boolean) {
  const name = (bs ? BS_MONTHS : AD_MONTHS)[np ? 'np' : 'en'][month - 1];
  const text = !bs && !np ? `${name} ${day}, ${year}` : `${day} ${name} ${year}`;
  return np ? nepaliDigits(text) : text;
}

/** shortDate with the weekday in front. `ad` is the same day in the English calendar. */
export function fullDate(date: CalendarDate, bs: boolean, np: boolean, ad: CalendarDate) {
  const weekday = WEEKDAYS[np ? 'np' : 'en'][new Date(Date.UTC(ad.year, ad.month - 1, ad.day)).getUTCDay()];
  return `${weekday}, ${shortDate(date, bs, np)}`;
}

/**
 * Nepal publishes each year's month lengths shortly before it starts. The library's
 * lengths match an independent table for 2075–2083 BS; from 2084 on, tables disagree.
 */
export const LAST_CONFIRMED_BS_YEAR = 2083;
