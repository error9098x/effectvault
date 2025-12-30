import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const HoverCard: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    setRotateX(yPct * -30);
    setRotateY(xPct * 30);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div className="flex items-center justify-center w-full h-full bg-[#111] perspective-1000">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transformStyle: "preserve-3d",
        }}
        animate={{
          rotateX,
          rotateY
        }}
        className="relative w-48 h-64 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 p-4 shadow-xl cursor-pointer"
      >
        <div 
            style={{ transform: "translateZ(50px)" }}
            className="absolute inset-4 bg-white/10 rounded-lg backdrop-blur-md flex flex-col items-center justify-center border border-white/20"
        >
            <h3 className="text-white font-bold text-xl">HOVER ME</h3>
            <p className="text-white/70 text-sm mt-2">3D Tilt Effect</p>
        </div>
      </motion.div>
    </div>
  );
};

export default HoverCard;