import React from 'react';

interface NeonLoaderProps {
  text?: string;
}

export default function NeonLoader({ text }: NeonLoaderProps) {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="w-16 h-16 border-4 border-transparent border-t-[#00ff00] border-b-[#00ff00] rounded-full animate-spin shadow-[0_0_15px_#00ff00]"></div>
      {text && <p className="text-[#00ff00] font-medium tracking-widest animate-pulse">{text}</p>}
    </div>
  );
}
