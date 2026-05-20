export type ZoneType = 'like' | 'dislike';

export type ZoneLayout = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type StationeryItem = {
  id: string;
  label: string;
  emoji: string;
};

export type CardState = {
  origin: { x: number; y: number } | null;
  droppedZone: ZoneType | null;
};