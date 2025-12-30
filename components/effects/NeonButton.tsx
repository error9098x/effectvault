import React from 'react';

const NeonButton: React.FC = () => {
  return (
    <div className="flex items-center justify-center w-full h-full bg-[#050505]">
      <button className="relative px-8 py-4 text-[#03e9f4] font-bold uppercase tracking-widest text-lg overflow-hidden transition-all duration-500 hover:bg-[#03e9f4] hover:text-[#050505] hover:shadow-[0_0_5px_#03e9f4,0_0_25px_#03e9f4,0_0_50px_#03e9f4,0_0_200px_#03e9f4] group">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        NEON BUTTON
        
        {/* Borders animated via pseudo elements usually, here simplfied for React/Tailwind inline */}
        <div className="absolute top-0 left-[-100%] w-full h-[2px] bg-gradient-to-r from-transparent to-[#03e9f4] animate-[slideRight_1s_linear_infinite]" />
        <div className="absolute top-[-100%] right-0 w-[2px] h-full bg-gradient-to-b from-transparent to-[#03e9f4] animate-[slideDown_1s_linear_infinite_0.25s]" />
        <div className="absolute bottom-0 right-[-100%] w-full h-[2px] bg-gradient-to-l from-transparent to-[#03e9f4] animate-[slideLeft_1s_linear_infinite_0.5s]" />
        <div className="absolute bottom-[-100%] left-0 w-[2px] h-full bg-gradient-to-t from-transparent to-[#03e9f4] animate-[slideUp_1s_linear_infinite_0.75s]" />
      </button>
      <style>{`
        @keyframes slideRight { 0% { left: -100%; } 50%, 100% { left: 100%; } }
        @keyframes slideDown { 0% { top: -100%; } 50%, 100% { top: 100%; } }
        @keyframes slideLeft { 0% { right: -100%; } 50%, 100% { right: 100%; } }
        @keyframes slideUp { 0% { bottom: -100%; } 50%, 100% { bottom: 100%; } }
      `}</style>
    </div>
  );
};

export default NeonButton;