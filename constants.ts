
import { Option, AspectRatio, LightingStyle, CameraAngle, Lens } from './types';

export const ASPECT_RATIOS: Option<AspectRatio>[] = [
  { value: '1:1', label: '1:1 (Square)' },
  { value: '16:9', label: '16:9 (Widescreen)' },
  { value: '9:16', label: '9:16 (Vertical)' },
  { value: '4:3', label: '4:3 (Standard)' },
  { value: '3:4', label: '3:4 (Portrait)' },
];

export const LIGHTING_STYLES: Option<LightingStyle>[] = [
  { value: 'Studio', label: 'Studio Lighting' },
  { value: 'Natural', label: 'Natural Sunlight' },
  { value: 'Dramatic', label: 'Dramatic Shadows' },
  { value: 'Backlit', label: 'Backlit / Rim Lighting' },
  { value: 'Ambient', label: 'Soft Ambient Light' },
];

export const CAMERA_ANGLES: Option<CameraAngle>[] = [
  { value: 'Eye-level', label: 'Eye-level Shot' },
  { value: 'High-angle', label: 'High-angle Shot' },
  { value: 'Low-angle', label: 'Low-angle Shot' },
  { value: 'Dutch', label: 'Dutch Angle' },
  { value: 'Birds-eye', label: "Bird's-eye View" },
];

export const LENSES: Option<Lens>[] = [
  { value: '50mm', label: 'Standard (50mm)' },
  { value: 'Wide-angle', label: 'Wide-angle (24mm)' },
  { value: 'Telephoto', label: 'Telephoto (135mm)' },
  { value: 'Macro', label: 'Macro Lens' },
  { value: 'Fisheye', label: 'Fisheye Lens' },
];
