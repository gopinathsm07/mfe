import { EnumHelperDateDiff } from '../../helpers/constant/enum.constants';

export interface IhelperDateOptionsDiff {
  format?: EnumHelperDateDiff;
}

export interface IhelperDateOptionsBase {
  fromDate?: Date;
}

export type IhelperDateOptionsForward = IhelperDateOptionsBase;
export type IhelperDateOptionsBackward = IhelperDateOptionsBase;
