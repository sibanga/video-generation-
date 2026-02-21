import { TransitionType } from '../types';

export interface TransitionInfo {
  id: TransitionType;
  name: string;
  description: string;
  icon: string;
  cssClass: string;
}

export const transitions: TransitionInfo[] = [
  {
    id: 'zoom-in',
    name: 'Zoom In',
    description: 'Zoom into the next clip',
    icon: '🔍',
    cssClass: 'transition-zoom-in'
  },
  {
    id: 'zoom-out',
    name: 'Zoom Out',
    description: 'Zoom out to reveal the next clip',
    icon: '🔎',
    cssClass: 'transition-zoom-out'
  },
  {
    id: 'spin',
    name: 'Spin',
    description: 'Rotate to the next clip',
    icon: '🔄',
    cssClass: 'transition-spin'
  },
  {
    id: 'slide-left',
    name: 'Slide Left',
    description: 'Slide left to next clip',
    icon: '⬅️',
    cssClass: 'transition-slide-left'
  },
  {
    id: 'slide-right',
    name: 'Slide Right',
    description: 'Slide right to next clip',
    icon: '➡️',
    cssClass: 'transition-slide-right'
  },
  {
    id: 'slide-up',
    name: 'Slide Up',
    description: 'Slide up to next clip',
    icon: '⬆️',
    cssClass: 'transition-slide-up'
  },
  {
    id: 'slide-down',
    name: 'Slide Down',
    description: 'Slide down to next clip',
    icon: '⬇️',
    cssClass: 'transition-slide-down'
  },
  {
    id: 'blur',
    name: 'Blur',
    description: 'Blur transition between clips',
    icon: '💨',
    cssClass: 'transition-blur'
  },
  {
    id: 'flash',
    name: 'Flash',
    description: 'White flash transition',
    icon: '⚡',
    cssClass: 'transition-flash'
  },
  {
    id: 'glitch',
    name: 'Glitch',
    description: 'Digital glitch effect',
    icon: '📺',
    cssClass: 'transition-glitch'
  },
  {
    id: 'fade',
    name: 'Fade',
    description: 'Smooth fade transition',
    icon: '🌫️',
    cssClass: 'transition-fade'
  },
  {
    id: 'rotate-scale',
    name: 'Rotate & Scale',
    description: 'Rotate and scale combined',
    icon: '🎡',
    cssClass: 'transition-rotate-scale'
  }
];

export const easingOptions = [
  { value: 'ease', label: 'Ease' },
  { value: 'ease-in', label: 'Ease In' },
  { value: 'ease-out', label: 'Ease Out' },
  { value: 'ease-in-out', label: 'Ease In Out' },
  { value: 'linear', label: 'Linear' },
  { value: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)', label: 'Bounce' },
];
