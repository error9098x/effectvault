import React from 'react';

const PulseLoader: React.FC = () => {
  return (
    <div className="flex items-center justify-center w-full h-full bg-[#0a0a0b]">
       <div className="relative flex items-center justify-center">
            <div className="absolute w-12 h-12 rounded-full bg-cyan-500 opacity-75 animate-ping"></div>
            <div className="relative w-8 h-8 rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.5)]"></div>
       </div>
    </div>
  );
};

export default PulseLoader;