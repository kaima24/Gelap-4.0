
import React, { useState, useEffect, useCallback } from 'react';
import { GoogleGenAI, Modality } from '@google/genai';
import { fileToBase64 } from './services/geminiService';
import { AppState } from './types';
import { LIGHTING_STYLES, CAMERA_ANGLES, LENSES } from './constants';
import ControlPanel from './components/ControlPanel';
import ImageWorkspace from './components/ImageWorkspace';
import SplashScreen from './components/SplashScreen';

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [appState, setAppState] = useState<AppState>({
    productImage: null,
    styleImage: null,
    generatedImage: null,
    aspectRatio: '1:1',
    lightingStyle: 'Studio',
    cameraAngle: 'Eye-level',
    lens: '50mm',
    generatedPrompt: '',
    editPrompt: '',
    isLoading: false,
    error: null,
  });

  const updateState = <K extends keyof AppState>(key: K, value: AppState[K]) => {
    setAppState(prevState => ({ ...prevState, [key]: value }));
  };

  const generatePromptText = useCallback(() => {
    const { lightingStyle, cameraAngle, lens, aspectRatio, styleImage } = appState;
    let prompt = `A professional, high-resolution product photograph.`;
    prompt += ` The lighting should be ${LIGHTING_STYLES.find(l => l.value === lightingStyle)?.label.toLowerCase()}.`;
    prompt += ` The camera angle is ${CAMERA_ANGLES.find(a => a.value === cameraAngle)?.label.toLowerCase()}.`;
    prompt += ` Captured with a ${LENSES.find(l => l.value === lens)?.label.toLowerCase()} lens.`;
    prompt += ` The desired aspect ratio is ${aspectRatio}.`;
    if (styleImage) {
      prompt += ` The overall style, mood, and color palette should be heavily inspired by the provided reference image.`;
    }
    prompt += ` The product should be the main focus, sharp, and well-lit.`;
    updateState('generatedPrompt', prompt);
  }, [appState.lightingStyle, appState.cameraAngle, appState.lens, appState.aspectRatio, appState.styleImage]);

  useEffect(() => {
    generatePromptText();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [generatePromptText]);

  const handleGeneration = async (isEditing: boolean) => {
    const baseImage = isEditing ? appState.generatedImage : appState.productImage;
    if (!baseImage) {
      updateState('error', isEditing ? 'Generate an image first before editing.' : 'Please upload a product image first.');
      return;
    }

    updateState('isLoading', true);
    updateState('error', null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const baseImageBase64 = await fileToBase64(baseImage.file);
      
      const parts: any[] = [
        { inlineData: { data: baseImageBase64, mimeType: baseImage.file.type } },
        { text: isEditing ? appState.editPrompt : appState.generatedPrompt },
      ];

      if (!isEditing && appState.styleImage) {
        const styleImageBase64 = await fileToBase64(appState.styleImage.file);
        parts.push({ inlineData: { data: styleImageBase64, mimeType: appState.styleImage.file.type } });
      }

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts },
        config: { responseModalities: [Modality.IMAGE] },
      });

      const firstPart = response.candidates?.[0]?.content?.parts?.[0];
      if (firstPart && firstPart.inlineData) {
        const newImageData = firstPart.inlineData.data;
        const mimeType = 'image/png';
        
        const byteCharacters = atob(newImageData);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const imageBlob = new Blob([byteArray], { type: mimeType });

        const newImageFile = new File([imageBlob], `generated-image-${Date.now()}.png`, { type: mimeType });
        updateState('generatedImage', { file: newImageFile, preview: `data:image/png;base64,${newImageData}` });
      } else {
        throw new Error('No image was generated. The model may have refused the prompt.');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      console.error(err);
      updateState('error', `Generation failed: ${errorMessage}`);
    } finally {
      updateState('isLoading', false);
    }
  };

  return (
    <>
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
      
      <div className={`min-h-screen bg-background text-foreground font-sans transition-opacity duration-1000 ${showSplash ? 'h-screen overflow-hidden opacity-0' : 'opacity-100'}`}>
        {/* Modern Header */}
        <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container mx-auto px-6 h-14 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">
                    G
                </div>
                <h1 className="text-xl font-bold tracking-tight">
                Gelap <span className="text-muted-foreground font-normal">4.0</span>
                </h1>
            </div>
            <div className="text-sm text-muted-foreground hidden sm:block">
                Powered by Nano Banana
            </div>
          </div>
        </header>

        <main className="container mx-auto p-4 sm:p-6 lg:p-8 max-w-[1600px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 sticky top-24">
              <ControlPanel appState={appState} updateState={updateState} />
            </div>
            <div className="lg:col-span-8">
              <ImageWorkspace appState={appState} handleGeneration={handleGeneration} updateState={updateState}/>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default App;
