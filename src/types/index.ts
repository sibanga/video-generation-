export type TransitionType = 
  | 'zoom-in'
  | 'zoom-out'
  | 'spin'
  | 'slide-left'
  | 'slide-right'
  | 'slide-up'
  | 'slide-down'
  | 'blur'
  | 'flash'
  | 'glitch'
  | 'fade'
  | 'rotate-scale';

export interface VideoClip {
  id: string;
  file: File;
  url: string;
  duration: number;
  thumbnail: string;
}

export interface TransitionSettings {
  type: TransitionType;
  duration: number;
  easing: string;
}
