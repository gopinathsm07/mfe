import moment from 'moment-timezone';
import type { Moment } from 'moment-timezone';

import type {
  IhelperDateOptionsBackward,
  IhelperDateOptionsDiff,
  IhelperDateOptionsForward
} from '../../types/common/DateInterface';

import { EnumHelperDateDiff } from '../constant/enum.constants';

/* ------------------------------------------------------------------ */
/* Direction (enum replacement - erasable & Vite-safe)                */
/* ------------------------------------------------------------------ */

export const Direction = {
  Forward: 'forward',
  Backward: 'backward'
} as const;

export type Direction = typeof Direction[keyof typeof Direction];

/* ------------------------------------------------------------------ */
/* Internal helpers                                                    */
/* ------------------------------------------------------------------ */

const adjustDate = (
  amount: number,
  unit: moment.unitOfTime.DurationConstructor,
  direction: Direction,
  fromDate?: Date
): Date => {
  const base = moment(fromDate);

  return direction === Direction.Forward
    ? base.add(amount, unit).toDate()
    : base.subtract(amount, unit).toDate();
};

/* ------------------------------------------------------------------ */
/* Date Helper Service                                                 */
/* ------------------------------------------------------------------ */

const DateHelperService = {
  calculateAge(dateOfBirth: Date): number {
    return moment().diff(moment(dateOfBirth), 'years');
  },

  diff(
    dateOne: Date,
    dateTwoMoreThanDateOne: Date,
    options?: IhelperDateOptionsDiff
  ): number {
    const mDateOne = moment(dateOne);
    const mDateTwo = moment(dateTwoMoreThanDateOne);
    const diff = moment.duration(mDateTwo.diff(mDateOne));

    switch (options?.format) {
      case EnumHelperDateDiff.MILLISECONDS:
        return diff.asMilliseconds();
      case EnumHelperDateDiff.SECONDS:
        return diff.asSeconds();
      case EnumHelperDateDiff.MINUTES:
        return diff.asMinutes();
      case EnumHelperDateDiff.HOURS:
        return diff.asHours();
      case EnumHelperDateDiff.MONTHS:
        return diff.months();
      case EnumHelperDateDiff.YEARS:
        return diff.years();
      default:
        return diff.asDays();
    }
  },

  check(date: string | Date | number): boolean {
    return moment(date, true).isValid();
  },

  checkTimestamp(timestamp: number): boolean {
    return moment(timestamp, true).isValid();
  },

  forwardInMilliseconds(ms: number, options?: IhelperDateOptionsForward): Date {
    return adjustDate(ms, EnumHelperDateDiff.MILLISECONDS, Direction.Forward, options?.fromDate);
  },

  backwardInMilliseconds(ms: number, options?: IhelperDateOptionsBackward): Date {
    return adjustDate(ms, EnumHelperDateDiff.MILLISECONDS, Direction.Backward, options?.fromDate);
  },

  forwardInSeconds(sec: number, options?: IhelperDateOptionsForward): Date {
    return adjustDate(sec, EnumHelperDateDiff.SECONDS, Direction.Forward, options?.fromDate);
  },

  backwardInSeconds(sec: number, options?: IhelperDateOptionsBackward): Date {
    return adjustDate(sec, EnumHelperDateDiff.SECONDS, Direction.Backward, options?.fromDate);
  },

  forwardInMinutes(min: number, options?: IhelperDateOptionsForward): Date {
    return adjustDate(min, EnumHelperDateDiff.MINUTES, Direction.Forward, options?.fromDate);
  },

  backwardInMinutes(min: number, options?: IhelperDateOptionsBackward): Date {
    return adjustDate(min, EnumHelperDateDiff.MINUTES, Direction.Backward, options?.fromDate);
  },

  forwardInHours(hours: number, options?: IhelperDateOptionsForward): Date {
    return adjustDate(hours, EnumHelperDateDiff.HOURS, Direction.Forward, options?.fromDate);
  },

  backwardInHours(hours: number, options?: IhelperDateOptionsBackward): Date {
    return adjustDate(hours, EnumHelperDateDiff.HOURS, Direction.Backward, options?.fromDate);
  },

  forwardInDays(days: number, options?: IhelperDateOptionsForward): Date {
    return adjustDate(days, EnumHelperDateDiff.DAYS, Direction.Forward, options?.fromDate);
  },

  backwardInDays(days: number, options?: IhelperDateOptionsBackward): Date {
    return adjustDate(days, EnumHelperDateDiff.DAYS, Direction.Backward, options?.fromDate);
  },

  forwardInMonths(months: number, options?: IhelperDateOptionsForward): Date {
    return adjustDate(months, EnumHelperDateDiff.MONTHS, Direction.Forward, options?.fromDate);
  },

  backwardInMonths(months: number, options?: IhelperDateOptionsBackward): Date {
    return adjustDate(months, EnumHelperDateDiff.MONTHS, Direction.Backward, options?.fromDate);
  },

  toUTCConversion(date: Moment | null): Moment {
    return moment(date).utc();
  }
};

/* ------------------------------------------------------------------ */
/* Formats                                                             */
/* ------------------------------------------------------------------ */

export const getDateFormat = (): string => 'MM-DD-YY';
export const getTimeFormat = (): string => 'HH:mm';

export default DateHelperService;
