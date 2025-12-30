import React, { useEffect, useRef } from 'react';

/**
 * Geometric Helper Functions
 * (Unchanged from previous version)
 */
const GEOMETRY = {
  pointInCircle: (px, py, cx, cy, radius) => {
    const dx = px - cx;
    const dy = py - cy;
    return dx * dx + dy * dy <= radius * radius;
  },
  pointInRing: (px, py, cx, cy, outerRadius, innerRadius) => {
    const dx = px - cx;
    const dy = py - cy;
    const distSq = dx * dx + dy * dy;
    return distSq <= outerRadius * outerRadius && distSq >= innerRadius * innerRadius;
  },
  pointInRectangle: (px, py, cx, cy, w, h, rotation) => {
    const dx = px - cx;
    const dy = py - cy;
    const cos = Math.cos(-rotation);
    const sin = Math.sin(-rotation);
    const localX = dx * cos - dy * sin;
    const localY = dx * sin + dy * cos;
    return Math.abs(localX) <= w / 2 && Math.abs(localY) <= h / 2;
  },
  pointInTriangle: (px, py, cx, cy, size, rotation) => {
    const radius = size;
    const angles = [
      rotation - Math.PI / 2,
      rotation + (2 * Math.PI) / 3 - Math.PI / 2,
      rotation + (4 * Math.PI) / 3 - Math.PI / 2,
    ];
    const vertices = angles.map(angle => ({
      x: cx + Math.cos(angle) * radius,
      y: cy + Math.sin(angle) * radius,
    }));
    const [v0, v1, v2] = vertices;
    const dX = px - v2.x;
    const dY = py - v2.y;
    const dX21 = v2.x - v1.x;
    const dY12 = v1.y - v2.y;
    const D = dY12 * (v0.x - v2.x) + dX21 * (v0.y - v2.y);
    const s = dY12 * dX + dX21 * dY;
    const t = (v2.y - v0.y) * dX + (v0.x - v2.x) * dY;
    if (D < 0) return s <= 0 && t <= 0 && s + t >= D;
    return s >= 0 && t >= 0 && s + t <= D;
  },
  pointInStar: (px, py, cx, cy, outerR, innerR, points, rotation) => {
    const dx = px - cx;
    const dy = py - cy;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist > outerR) return false;
    const angle = Math.atan2(dy, dx) - rotation;
    const slice = Math.PI / points;
    const a = ((angle % (2 * slice)) + 2 * slice) % (2 * slice);
    const r = a < slice
      ? innerR + (outerR - innerR) * (1 - a / slice)
      : innerR + (outerR - innerR) * ((a - slice) / slice);
    return dist <= r;
  },
  pointInDiamond: (px, py, cx, cy, w, h, rotation) => {
    const dx = px - cx;
    const dy = py - cy;
    const cos = Math.cos(-rotation);
    const sin = Math.sin(-rotation);
    const localX = dx * cos - dy * sin;
    const localY = dx * sin + dy * cos;
    return Math.abs(localX) / w + Math.abs(localY) / h <= 0.5;
  },
  pointInAsterisk: (px, py, cx, cy, radius, armWidth, arms, rotation) => {
    const dx = px - cx;
    const dy = py - cy;
    if (dx * dx + dy * dy > radius * radius) return false;
    const halfThickness = armWidth / 2;
    const segmentLength = Math.max(0, radius - halfThickness);
    const numBars = Math.floor(arms / 2); 
    const angleStep = Math.PI / numBars;
    for (let i = 0; i < numBars; i++) {
      const theta = rotation + i * angleStep;
      const cos = Math.cos(-theta);
      const sin = Math.sin(-theta);
      const lx = dx * cos - dy * sin;
      const ly = dx * sin + dy * cos;
      const clampedX = Math.max(-segmentLength, Math.min(segmentLength, lx));
      const distX = lx - clampedX;
      const distY = ly;
      if (distX * distX + distY * distY <= halfThickness * halfThickness) return true;
    }
    return false;
  }
};

const DreamGridBackground = ({ children }) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let animationId;
    let width, height;
    
    // ---------------- CONFIGURATION ----------------
    const CONFIG = {
      dotSpacing: 13,
      dotRadius: 1,
      baseOpacity: 0.12,
      shapeOpacity: 0.55, 
      backgroundColor: '#050505',
      baseDotColor: { r: 255, g: 255, b: 255 },
      // Reduced default multiplier slightly because we now add scaling
      speedMultiplier: 5, 
      gradientIntensity: 0.2, 
      gradientSubtlety: 0.7, 
      separationEnabled: true,
      separationDistance: 100, 
      separationForce: 0.15, 
      borderRepulsionForce: 0.8,
      dynamicGradient: true,
      dynamicGradientStrength: 0.15,
      parallaxEnabled: true,
      parallaxStrength: 500,
      parallaxEase: 0.05,
    };

    const COLORS = {
      blue: { r: 90, g: 170, b: 240 },
      green: { r: 60, g: 210, b: 140 },
      orange: { r: 240, g: 160, b: 80 },
      cyan: { r: 70, g: 200, b: 230 },
      pink: { r: 230, g: 130, b: 190 },
      purple: { r: 180, g: 130, b: 230 },
      yellow: { r: 230, g: 210, b: 80 },
      red: { r: 220, g: 110, b: 120 },
    };

    let dots = [];
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0, isActive: false };
    const parallax = { currentX: 0, currentY: 0 };
    
    // Initial Shapes Definitions (Velocities and depth are placeholders, set in initializeShapePositions)
    const shapes = [
      { type: 'circle', x: 0, y: 0, vx: 0, vy: 0, radius: 140, color: COLORS.blue, depth: 1 },
      { type: 'rectangle', x: 0, y: 0, vx: 0, vy: 0, width: 280, height: 160, rotation: 0, rotationSpeed: 0.008, color: COLORS.green, depth: 1 },
      { type: 'triangle', x: 0, y: 0, vx: 0, vy: 0, size: 100, rotation: 0, rotationSpeed: -0.006, color: COLORS.orange, depth: 1 },
      { type: 'ring', x: 0, y: 0, vx: 0, vy: 0, outerRadius: 130, innerRadius: 85, color: COLORS.cyan, depth: 1 },
      { type: 'star', x: 0, y: 0, vx: 0, vy: 0, outerRadius: 120, innerRadius: 50, points: 4, rotation: 0, rotationSpeed: 0.01, color: COLORS.pink, depth: 1 },
      { type: 'diamond', x: 0, y: 0, vx: 0, vy: 0, width: 160, height: 220, rotation: 0, rotationSpeed: 0.007, color: COLORS.purple, depth: 1 },
      { type: 'asterisk', x: 0, y: 0, vx: 0, vy: 0, radius: 130, armWidth: 80, arms: 6, rotation: 0, rotationSpeed: 0.005, color: COLORS.red, depth: 1 },
    ];

    function calculateDots() {
      dots = [];
      const cols = Math.ceil(width / CONFIG.dotSpacing) + 1;
      const rows = Math.ceil(height / CONFIG.dotSpacing) + 1;
      const offsetX = (width - (cols - 1) * CONFIG.dotSpacing) / 2;
      const offsetY = (height - (rows - 1) * CONFIG.dotSpacing) / 2;
      
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          dots.push({
            x: offsetX + i * CONFIG.dotSpacing,
            y: offsetY + j * CONFIG.dotSpacing,
            currentOpacity: CONFIG.baseOpacity,
            currentColor: { ...CONFIG.baseDotColor },
          });
        }
      }
    }

    // --- FIX: SCALED SPEEDS BASED ON SCREEN SIZE ---
    function initializeShapePositions() {
      const margin = 200;
      const gridCols = 3;
      const gridRows = 2;
      const cellWidth = (width - margin * 2) / gridCols;
      const cellHeight = (height - margin * 2) / gridRows;
      
      // We calculate a ratio based on a "standard" 1600px wide screen.
      // If screen is 800px, speed is 0.5x. If screen is 3200px, speed is 2x.
      // We clamp the minimum width to 600 to prevent it from stopping on mobile.
      const referenceWidth = 1600;
      const screenScale = Math.max(width, 600) / referenceWidth;
      
      shapes.forEach((shape, index) => {
        const col = index % gridCols;
        const row = Math.floor(index / gridCols);
        const baseX = margin + cellWidth * (col + 0.5);
        const baseY = margin + cellHeight * (row + 0.5);
        
        // Position
        shape.x = baseX + (Math.random() - 0.5) * cellWidth * 0.5;
        shape.y = baseY + (Math.random() - 0.5) * cellHeight * 0.5;
        
        // Depth
        shape.depth = 0.5 + Math.random();
        
        // Velocity: Base random speed * Config * ScreenScale
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.8 + Math.random() * 0.4) * CONFIG.speedMultiplier * screenScale;
        
        shape.vx = Math.cos(angle) * speed;
        shape.vy = Math.sin(angle) * speed;
      });
    }

    function resize() {
      const container = containerRef.current;
      if (!container) return;
      
      width = canvas.width = container.clientWidth;
      height = canvas.height = container.clientHeight;
      calculateDots();
      // Re-initialize shapes to adjust speed if the user significantly resizes the window
      initializeShapePositions();
    }

    function blendToWhite(color, factor) {
      return {
        r: color.r + (255 - color.r) * factor,
        g: color.g + (255 - color.g) * factor,
        b: color.b + (255 - color.b) * factor,
      };
    }

    function getShapePointData(px, py, shape) {
      let inside = false;
      let edgeProximity = 0; 
      let velocityBias = 0; 
      
      const effectiveX = shape.x + (parallax.currentX * shape.depth);
      const effectiveY = shape.y + (parallax.currentY * shape.depth);
      const dx = px - effectiveX;
      const dy = py - effectiveY;
      
      switch (shape.type) {
        case 'circle':
          inside = GEOMETRY.pointInCircle(px, py, effectiveX, effectiveY, shape.radius);
          if (inside) edgeProximity = Math.sqrt(dx * dx + dy * dy) / shape.radius;
          break;
        case 'ring':
          inside = GEOMETRY.pointInRing(px, py, effectiveX, effectiveY, shape.outerRadius, shape.innerRadius);
          if (inside) {
            const dist = Math.sqrt(dx * dx + dy * dy);
            const ringCenter = (shape.outerRadius + shape.innerRadius) / 2;
            const ringWidth = (shape.outerRadius - shape.innerRadius) / 2;
            edgeProximity = Math.abs(dist - ringCenter) / ringWidth;
          }
          break;
        case 'rectangle':
          inside = GEOMETRY.pointInRectangle(px, py, effectiveX, effectiveY, shape.width, shape.height, shape.rotation);
          if (inside) {
            const cos = Math.cos(-shape.rotation);
            const sin = Math.sin(-shape.rotation);
            const localX = dx * cos - dy * sin;
            const localY = dx * sin + dy * cos;
            edgeProximity = Math.max(Math.abs(localX) / (shape.width / 2), Math.abs(localY) / (shape.height / 2));
          }
          break;
        case 'triangle':
          inside = GEOMETRY.pointInTriangle(px, py, effectiveX, effectiveY, shape.size, shape.rotation);
          if (inside) edgeProximity = Math.min(1, Math.sqrt(dx * dx + dy * dy) / (shape.size * 0.7));
          break;
        case 'star':
          inside = GEOMETRY.pointInStar(px, py, effectiveX, effectiveY, shape.outerRadius, shape.innerRadius, shape.points, shape.rotation);
          if (inside) edgeProximity = Math.sqrt(dx * dx + dy * dy) / shape.outerRadius;
          break;
        case 'diamond':
          inside = GEOMETRY.pointInDiamond(px, py, effectiveX, effectiveY, shape.width, shape.height, shape.rotation);
          if (inside) {
             const cos = Math.cos(-shape.rotation);
             const sin = Math.sin(-shape.rotation);
             const localX = dx * cos - dy * sin;
             const localY = dx * sin + dy * cos;
             edgeProximity = Math.min(1, (Math.abs(localX) / (shape.width / 2) + Math.abs(localY) / (shape.height / 2)) * 1.5);
          }
          break;
        case 'asterisk':
          inside = GEOMETRY.pointInAsterisk(px, py, effectiveX, effectiveY, shape.radius, shape.armWidth, shape.arms, shape.rotation);
          if (inside) edgeProximity = Math.min(1, Math.sqrt(dx * dx + dy * dy) / shape.radius);
          break;
        default: break;
      }
      
      if (inside && CONFIG.dynamicGradient) {
        const speed = Math.sqrt(shape.vx * shape.vx + shape.vy * shape.vy);
        if (speed > 0.1) {
          const nvx = shape.vx / speed;
          const nvy = shape.vy / speed;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > 0.1) velocityBias = (dx * nvx + dy * nvy) / dist;
        }
      }
      return { inside, edgeProximity, velocityBias };
    }

    function getPointIllumination(px, py) {
      for (const shape of shapes) {
        const { inside, edgeProximity, velocityBias } = getShapePointData(px, py, shape);
        if (inside) {
          let gradientFactor = edgeProximity * CONFIG.gradientIntensity;
          gradientFactor = Math.pow(gradientFactor, CONFIG.gradientSubtlety);
          if (CONFIG.dynamicGradient) {
            const dynamicBoost = (velocityBias * 0.5 + 0.5) * CONFIG.dynamicGradientStrength;
            gradientFactor = Math.min(1, gradientFactor + dynamicBoost * edgeProximity);
          }
          const blendedColor = blendToWhite(shape.color, gradientFactor);
          const opacityBoost = 1 + edgeProximity * 0.15;
          return { illuminated: true, color: blendedColor, opacity: Math.min(1, CONFIG.shapeOpacity * opacityBoost) };
        }
      }
      return { illuminated: false, color: CONFIG.baseDotColor, opacity: CONFIG.baseOpacity };
    }

    function applySeparation() {
      if (!CONFIG.separationEnabled) return;
      
      // Calculate max speed based on screen size too, so they don't slow down too much on big screens
      const screenScale = Math.max(width, 600) / 1600;
      
      for (let i = 0; i < shapes.length; i++) {
        for (let j = i + 1; j < shapes.length; j++) {
          const shapeA = shapes[i];
          const shapeB = shapes[j];
          const dx = shapeB.x - shapeA.x;
          const dy = shapeB.y - shapeA.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < CONFIG.separationDistance && distance > 0) {
            const force = (CONFIG.separationDistance - distance) / CONFIG.separationDistance;
            const forceX = (dx / distance) * force * CONFIG.separationForce;
            const forceY = (dy / distance) * force * CONFIG.separationForce;
            shapeA.vx -= forceX;
            shapeA.vy -= forceY;
            shapeB.vx += forceX;
            shapeB.vy += forceY;
          }
        }
      }
      
      shapes.forEach(shape => {
        const speed = Math.sqrt(shape.vx * shape.vx + shape.vy * shape.vy);
        const minSpeed = 0.8 * CONFIG.speedMultiplier * screenScale;
        const maxSpeed = 2.5 * CONFIG.speedMultiplier * screenScale;
        
        if (speed < minSpeed) {
          const scale = minSpeed / speed;
          shape.vx *= scale;
          shape.vy *= scale;
        } else if (speed > maxSpeed) {
          const scale = maxSpeed / speed;
          shape.vx *= scale;
          shape.vy *= scale;
        }
      });
    }

    function updateShapes() {
      applySeparation();
      if (CONFIG.parallaxEnabled && mouse.isActive) {
        const targetOffsetX = -mouse.targetX * CONFIG.parallaxStrength;
        const targetOffsetY = -mouse.targetY * CONFIG.parallaxStrength;
        parallax.currentX += (targetOffsetX - parallax.currentX) * CONFIG.parallaxEase;
        parallax.currentY += (targetOffsetY - parallax.currentY) * CONFIG.parallaxEase;
      }
      shapes.forEach(shape => {
        shape.x += shape.vx;
        shape.y += shape.vy;
        
        let boundingSize;
        switch (shape.type) {
          case 'circle': boundingSize = shape.radius; break;
          case 'ring': boundingSize = shape.outerRadius; break;
          case 'rectangle': boundingSize = Math.max(shape.width, shape.height) / 2; break;
          case 'triangle': boundingSize = shape.size; break;
          case 'star': boundingSize = shape.outerRadius; break;
          case 'diamond': boundingSize = Math.max(shape.width, shape.height) / 2; break;
          case 'asterisk': boundingSize = shape.radius; break;
          default: boundingSize = 100;
        }
        
        const margin = boundingSize + 20;
        if (shape.x < margin) { shape.x = margin; shape.vx = Math.abs(shape.vx) * CONFIG.borderRepulsionForce; }
        else if (shape.x > width - margin) { shape.x = width - margin; shape.vx = -Math.abs(shape.vx) * CONFIG.borderRepulsionForce; }
        if (shape.y < margin) { shape.y = margin; shape.vy = Math.abs(shape.vy) * CONFIG.borderRepulsionForce; }
        else if (shape.y > height - margin) { shape.y = height - margin; shape.vy = -Math.abs(shape.vy) * CONFIG.borderRepulsionForce; }
        if (shape.rotation !== undefined) shape.rotation += shape.rotationSpeed;
      });
    }

    function render() {
      ctx.fillStyle = CONFIG.backgroundColor;
      ctx.fillRect(0, 0, width, height);
      dots.forEach(dot => {
        const { color, opacity } = getPointIllumination(dot.x, dot.y);
        const r = (color.r + 0.5) | 0;
        const g = (color.g + 0.5) | 0;
        const b = (color.b + 0.5) | 0;
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${opacity})`;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, CONFIG.dotRadius, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function animate() {
      updateShapes();
      render();
      animationId = requestAnimationFrame(animate);
    }

    const handleMouseMove = (e) => {
      const container = containerRef.current;
      if (!container) return;
      
      const rect = container.getBoundingClientRect();
      mouse.isActive = true;
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.targetX = (mouse.x / width) * 2 - 1;
      mouse.targetY = (mouse.y / height) * 2 - 1;
    };

    const handleResize = () => {
        resize();
        mouse.x = width / 2;
        mouse.y = height / 2;
        mouse.targetX = 0; 
        mouse.targetY = 0;
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }
    
    // Use ResizeObserver for container resize instead of window resize
    const resizeObserver = new ResizeObserver(handleResize);
    if (container) {
      resizeObserver.observe(container);
    }
    
    resize();
    mouse.x = width / 2;
    mouse.y = height / 2;
    animate();

    return () => {
      resizeObserver.disconnect();
      const container = containerRef.current;
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div ref={containerRef} style={{ position: 'relative', width: '100%', height: '100%', background: '#0a0a0a', overflow: 'hidden' }}>
      <canvas ref={canvasRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }} />
      {children && <div style={{ position: 'relative', zIndex: 1, width: '100%', height: '100%' }}>{children}</div>}
    </div>
  );
};

export default DreamGridBackground;