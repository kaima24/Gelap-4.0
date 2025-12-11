
export interface ImageFile {
  file: File;
  preview: string;
}

export type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:4';
export type LightingStyle = 'Studio' | 'Natural' | 'Dramatic' | 'Backlit' | 'Ambient';
export type CameraAngle = 'Eye-level' | 'High-angle' | 'Low-angle' | 'Dutch' | 'Birds-eye';
export type Lens = '50mm' | 'Wide-angle' | 'Telephoto' | 'Macro' | 'Fisheye';

export interface Option<T> {
  value: T;
  label: string;
}

export interface AppState {
    productImage: ImageFile | null;
    styleImage: ImageFile | null;
    generatedImage: ImageFile | null;
    aspectRatio: AspectRatio;
    lightingStyle: LightingStyle;
    cameraAngle: CameraAngle;
    lens: Lens;
    generatedPrompt: string;
    editPrompt: string;
    isLoading: boolean;
    error: string | null;
}
