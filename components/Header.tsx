
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-6 border-b border-gray-800">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
          AI Photo Editor
        </h1>
        <p className="mt-2 text-lg text-gray-400">
          Edit your photos with text prompts using Gemini.
        </p>
      </div>
    </header>
  );
};

export default Header;
