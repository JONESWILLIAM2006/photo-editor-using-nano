
import React, { useState, useMemo, useCallback } from 'react';
import { editImage } from './services/geminiService';
import Header from './components/Header';
import ImageDisplay from './components/ImageDisplay';
import Spinner from './components/Spinner';

const UploadIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
  </svg>
);

const WandIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.475 2.475-3 3 0 0 0 1.128 5.78A2.25 2.25 0 0 1 5.88 22.42a3 3 0 0 0 5.78-1.128 2.25 2.25 0 0 1 2.475-2.475 3 3 0 0 0-1.128-5.78Zm-4.59.182a.75.75 0 0 0-.914 1.22l.914-1.22Zm3.434.914a.75.75 0 0 0-1.22-.914l1.22.914ZM1.5 15a.75.75 0 0 0-.75.75V18a.75.75 0 0 0 1.5 0v-2.25A.75.75 0 0 0 1.5 15ZM22.5 15a.75.75 0 0 0-.75.75v2.25a.75.75 0 0 0 1.5 0v-2.25a.75.75 0 0 0-.75-.75ZM15 1.5a.75.75 0 0 0-.75.75V4.5a.75.75 0 0 0 1.5 0V2.25A.75.75 0 0 0 15 1.5ZM15 22.5a.75.75 0 0 0-.75.75v2.25a.75.75 0 0 0 1.5 0v-2.25a.75.75 0 0 0-.75-.75ZM1.5 6a.75.75 0 0 0-.75.75v2.25a.75.75 0 0 0 1.5 0V6.75A.75.75 0 0 0 1.5 6ZM22.5 6a.75.75 0 0 0-.75.75v2.25a.75.75 0 0 0 1.5 0V6.75a.75.75 0 0 0-.75-.75ZM6 1.5a.75.75 0 0 0-.75.75V4.5a.75.75 0 0 0 1.5 0V2.25A.75.75 0 0 0 6 1.5ZM6 22.5a.75.75 0 0 0-.75.75v2.25a.75.75 0 0 0 1.5 0v-2.25a.75.75 0 0 0-.75-.75Z" />
  </svg>
);


export default function App() {
  const [originalImage, setOriginalImage] = useState<File | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const originalImagePreview = useMemo(() => {
    return originalImage ? URL.createObjectURL(originalImage) : null;
  }, [originalImage]);

  const handleImageChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setOriginalImage(file);
      setEditedImage(null);
      setError(null);
      setPrompt('');
    }
  }, []);

  const handleGenerate = async () => {
    if (!originalImage || !prompt) {
      setError("Please upload an image and provide an editing prompt.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setEditedImage(null);

    try {
      const resultBase64 = await editImage(prompt, originalImage);
      if (resultBase64) {
        setEditedImage(`data:image/png;base64,${resultBase64}`);
      } else {
        throw new Error("The AI model did not return an image. Please try a different prompt.");
      }
    } catch (e) {
      console.error(e);
      setError((e as Error).message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleTryAgain = () => {
    setOriginalImage(null);
    setEditedImage(null);
    setError(null);
    setPrompt('');
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        {!originalImagePreview ? (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center">
            <label htmlFor="file-upload" className="cursor-pointer group">
              <div className="p-10 border-2 border-dashed border-gray-600 rounded-2xl hover:border-indigo-400 hover:bg-gray-800/50 transition-all duration-300">
                <UploadIcon className="w-16 h-16 mx-auto text-gray-500 group-hover:text-indigo-400 transition-colors" />
                <h2 className="mt-4 text-xl font-semibold tracking-wide">Upload a Photo</h2>
                <p className="mt-1 text-gray-400">Click here to select an image file</p>
              </div>
            </label>
            <input id="file-upload" type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
          </div>
        ) : (
          <div>
            <div className="w-full max-w-2xl mx-auto mb-8">
              <div className="relative">
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g., 'Add a wizard hat' or 'Turn this into a watercolor painting'"
                  className="w-full pl-4 pr-32 py-4 text-lg bg-gray-800 border-2 border-gray-700 rounded-full focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none transition-colors"
                  disabled={isLoading}
                />
                <button
                  onClick={handleGenerate}
                  disabled={isLoading || !prompt}
                  className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 rounded-full font-semibold hover:bg-indigo-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 transform active:scale-95"
                >
                  {isLoading ? <Spinner /> : <WandIcon className="w-5 h-5" />}
                  <span>Edit</span>
                </button>
              </div>
            </div>

            {error && (
              <div className="my-6 p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-lg text-center max-w-4xl mx-auto">
                <p><strong>Error:</strong> {error}</p>
                 <button onClick={handleTryAgain} className="mt-2 px-4 py-1 bg-red-700 hover:bg-red-600 rounded-md text-white font-semibold">
                  Start Over
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
              <ImageDisplay title="Original" imageUrl={originalImagePreview} />
              <ImageDisplay title="Edited" imageUrl={editedImage} isLoading={isLoading} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
