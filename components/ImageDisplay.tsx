
import React from 'react';
import Spinner from './Spinner';

interface ImageDisplayProps {
  title: string;
  imageUrl: string | null;
  isLoading?: boolean;
}

const ImageIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
  </svg>
);


const ImageDisplay: React.FC<ImageDisplayProps> = ({ title, imageUrl, isLoading = false }) => {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-2xl font-semibold text-center text-gray-300">{title}</h2>
      <div className="aspect-square w-full bg-gray-800/50 border-2 border-gray-700 rounded-2xl flex items-center justify-center overflow-hidden shadow-lg">
        {isLoading ? (
          <div className="flex flex-col items-center gap-4 text-gray-400">
            <Spinner large />
            <p>AI is thinking...</p>
          </div>
        ) : imageUrl ? (
          <img src={imageUrl} alt={title} className="w-full h-full object-contain" />
        ) : (
          <div className="text-center text-gray-500">
            <ImageIcon className="w-24 h-24 mx-auto" />
            <p className="mt-2">Your image will appear here</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageDisplay;
