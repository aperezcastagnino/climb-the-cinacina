import type { AssetConfig } from "./asset";

export type DialogData = {
  id?: string;
  description?: string;
  questStart: string[][];
  questInProgress: string[][];
  questPartiallyCompleted: string[][];
  questFinished: string[][];
  questWrongItem: string[][];
  questHints?: string[][];
  options?: string[];
  correctOption?: string;
  asset?: AssetConfig;
  quantityToCollect?: number;
  completed?: boolean;
  disable?: boolean;
};

export type RawDialogData = {
  id?: string;
  description?: string;
  questStart: string[];
  questStartIA?: string[];
  questPartiallyCompleted: string[];
  questPartiallyCompletedIA?: string[];
  questInProgress: string[];
  questInProgressIA?: string[];
  questFinished: string[];
  questFinishedIA?: string[];
  questWrongItem: string[];
  questWrongItemIA?: string[];
  questHints?: string[];
  questHintsIA?: string[];
  options?: string[];
  correctOption?: string;
  assetKey?: string;
  quantityToCollect?: number;
  disable?: boolean;
};
