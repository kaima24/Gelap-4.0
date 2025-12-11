
import React from 'react';
import { ImageFile, AppState, AspectRatio, LightingStyle, CameraAngle, Lens } from '../types';
import { ASPECT_RATIOS, LIGHTING_STYLES, CAMERA_ANGLES, LENSES } from '../constants';
import ImageUploader from './ImageUploader';
import Dropdown from './Dropdown';

interface ControlPanelProps {
    appState: AppState;
    updateState: <K extends keyof AppState>(key: K, value: AppState[K]) => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ appState, updateState }) => {
    
    const handleImageUpload = (file: File, type: 'product' | 'style') => {
        const imageFile: ImageFile = {
            file,
            preview: URL.createObjectURL(file),
        };
        if (type === 'product') {
            updateState('productImage', imageFile);
        } else {
            updateState('styleImage', imageFile);
        }
    };

    return (
        <div className="space-y-6">
            <div className="bg-card text-card-foreground rounded-xl border border-border shadow-sm">
                <div className="p-6 space-y-6">
                    <div>
                        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">Input Images</h2>
                        <div className="grid grid-cols-1 gap-4">
                            <ImageUploader 
                                title="Product Photo" 
                                onImageUpload={(file) => handleImageUpload(file, 'product')}
                                uploadedImage={appState.productImage}
                            />
                            <ImageUploader 
                                title="Reference Style (Optional)" 
                                onImageUpload={(file) => handleImageUpload(file, 'style')}
                                uploadedImage={appState.styleImage}
                            />
                        </div>
                    </div>

                    <div className="border-t border-border pt-6">
                        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">Configuration</h2>
                        <div className="space-y-4">
                            <Dropdown
                                label="Aspect Ratio"
                                value={appState.aspectRatio}
                                onChange={(e) => updateState('aspectRatio', e.target.value as AspectRatio)}
                                options={ASPECT_RATIOS}
                            />
                            <Dropdown
                                label="Lighting"
                                value={appState.lightingStyle}
                                onChange={(e) => updateState('lightingStyle', e.target.value as LightingStyle)}
                                options={LIGHTING_STYLES}
                            />
                            <Dropdown
                                label="Angle"
                                value={appState.cameraAngle}
                                onChange={(e) => updateState('cameraAngle', e.target.value as CameraAngle)}
                                options={CAMERA_ANGLES}
                            />
                            <Dropdown
                                label="Lens"
                                value={appState.lens}
                                onChange={(e) => updateState('lens', e.target.value as Lens)}
                                options={LENSES}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ControlPanel;
