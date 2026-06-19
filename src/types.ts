export interface SnowflakeType {
  id: string;
  size: number; // in px
  left: number; // 0 to 100 %
  duration: number; // duration of fall in seconds
  delay: number; // delay before starting in seconds 
  sway: number; // custom horizontal sway offset
  opacity: number;
}

export interface BalloonType {
  id: string;
  size: number; // width in px
  left: number; // 0 to 100 %
  duration: number; // duration of rise in seconds
  delay: number; // delay before starting in seconds
  color: string; // elegant visual color
  sway: number; // horizontal sway offset
  opacity: number;
}
