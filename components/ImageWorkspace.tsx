
import React from 'react';
import { AppState } from '../types';
import { Spinner, ImageIcon } from './IconComponents';

interface ImageWorkspaceProps {
    appState: AppState;
    handleGeneration: (isEditing: boolean) => void;
    updateState: <K extends keyof AppState>(key: K, value: AppState[K]) => void;
}

const ImageWorkspace: React.FC<ImageWorkspaceProps> = ({ appState, handleGeneration, updateState }) => {
    const {
        productImage,
        generatedImage,
        generatedPrompt,
        editPrompt,
        isLoading,
        error
    } = appState;

    const displayImage = generatedImage || productImage;
    
    return (
        <div className="space-y-6">
            {/* Image Preview Area */}
            <div className="group relative w-full bg-card rounded-xl border border-border shadow-sm overflow-hidden min-h-[500px] flex flex-col">
                 <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
                    backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
                    backgroundSize: '20px 20px'
                 }}></div>
                
                <div className="flex-1 flex items-center justify-center p-8 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat opacity-100 relative z-10">
                     {isLoading && (
                        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-20 flex flex-col items-center justify-center space-y-4 transition-all">
                            <Spinner className="h-8 w-8 text-primary animate-spin" />
                            <p className="text-sm font-medium text-muted-foreground animate-pulse">Processing...</p>
                        </div>
                    )}
                    
                    {displayImage ? (
                        <div className="relative shadow-2xl rounded-lg overflow-hidden ring-1 ring-border/50">
                            <img src={displayImage.preview} alt="Workspace Content" className="max-h-[600px] w-auto object-contain" />
                        </div>
                    ) : (
                        <div className="text-center text-muted-foreground/50 border-2 border-dashed border-border p-12 rounded-xl">
                            <ImageIcon className="h-16 w-16 mx-auto mb-4 opacity-50" />
                            <p className="text-lg font-medium">Ready to Create</p>
                            <p className="text-sm">Upload a product image to begin</p>
                        </div>
                    )}
                </div>
            </div>

            {error && (
                 <div className="bg-destructive/10 border border-destructive/20 text-destructive text-sm px-4 py-3 rounded-md flex items-center" role="alert">
                    <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{error}</span>
                </div>
            )}
            
            {/* Actions Area */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Generation Card */}
                <div className="bg-card rounded-xl border border-border p-5 flex flex-col justify-between">
                     <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                             <label className="text-xs font-semibold text-foreground uppercase tracking-wider">System Prompt</label>
                             <span className="text-[10px] bg-muted px-2 py-0.5 rounded text-muted-foreground">Read-only</span>
                        </div>
                        <div className="bg-muted/30 rounded-md p-3 border border-border/50">
                             <p className="text-xs text-muted-foreground font-mono leading-relaxed line-clamp-3">
                                {generatedPrompt || "Waiting for inputs..."}
                             </p>
                        </div>
                    </div>
                    <button
                        onClick={() => handleGeneration(false)}
                        disabled={isLoading || !productImage}
                        className="w-full inline-flex items-center justify-center h-10 px-4 py-2 text-sm font-medium transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
                    >
                        {isLoading ? 'Processing...' : 'Generate New Variation'}
                    </button>
                </div>

                {/* Edit Card */}
                <div className="bg-card rounded-xl border border-border p-5 flex flex-col justify-between">
                    <div className="mb-4">
                        <label htmlFor="editPrompt" className="block text-xs font-semibold text-foreground uppercase tracking-wider mb-2">Refine Result</label>
                        <textarea
                            id="editPrompt"
                            rows={3}
                            className="w-full min-h-[80px] bg-background border border-input rounded-md px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none font-mono"
                            placeholder="Describe changes (e.g. 'Add a neon glow', 'Make background dark')"
                            value={editPrompt}
                            onChange={(e) => updateState('editPrompt', e.target.value)}
                        />
                    </div>
                    <button
                        onClick={() => handleGeneration(true)}
                        disabled={isLoading || !displayImage}
                        className="w-full inline-flex items-center justify-center h-10 px-4 py-2 text-sm font-medium transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background border border-input bg-transparent hover:bg-accent hover:text-accent-foreground"
                    >
                        {isLoading ? 'Applying...' : 'Apply Edits'}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ImageWorkspace;
