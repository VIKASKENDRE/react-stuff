// ScrollFrameSequence.tsx

import React, { useRef, useEffect, useCallback, useState } from 'react';

interface ScrollFrameSequenceProps {
  imagePathPrefix: string;
  frameCount: number;
  frameRate: number;
  initialLoadComplete: () => void;
  // NEW PROPS
  isCardActive: boolean;
  mousePosition: { x: number; y: number };
  isAtFrameZero: boolean;
}

const ScrollFrameSequence: React.FC<ScrollFrameSequenceProps> = ({
  imagePathPrefix,
  frameCount,
  frameRate,
  initialLoadComplete,
  isCardActive,
  mousePosition,
  isAtFrameZero,
}) => {
  const imageRef = useRef<HTMLImageElement>(null);
  const animationIdRef = useRef<number | undefined>(undefined);
  const lastFrameTimeRef = useRef<number>(0);
  const frameDuration = 1000 / frameRate;
  
  // Corrected Magnetic Stops for 24 FPS (4.0s, 8.0s, 14.5s, 16.0s, 20.0s)
  // 4.0*24=96, 8.0*24=192, 14.5*24=348, 16.0*24=384, 20.0*24=480
  const magneticStopsRef = useRef<number[]>([110, 192, 348, 400, 480]); 
  
  const isAutoAdvancingRef = useRef<boolean>(false);
  const autoAdvanceStartTimeRef = useRef<number>(0);
  const autoAdvanceStartPositionRef = useRef<number>(0);
  const lastRealScrollRef = useRef<number>(window.scrollY);

  const [imagesLoaded, setImagesLoaded] = useState(0); 

  // NEW STATE for Parallax Transform
  const [transformStyle, setTransformStyle] = useState({});

  // NEW STATE for Mouse-Controlled Frame Cycling
  const [isMouseCycling, setIsMouseCycling] = useState(false);
  const [baseFrame, setBaseFrame] = useState(1);
  const mouseFrameOffsetRef = useRef<number>(0);
  const lastMouseXRef = useRef<number>(0);
  const isMouseCyclingRef = useRef<boolean>(false); // Sync ref for immediate state check

  // Preload all images and cache them
  useEffect(() => {
    let loadedCount = 0;

    const loadNextImage = (index: number) => {
      if (index > frameCount) { 
        initialLoadComplete();
        return;
      }

      const img = new Image();
      img.onload = () => {
        loadedCount++;
        setImagesLoaded(loadedCount);
        loadNextImage(index + 1);
      };
      img.onerror = () => {
        console.error(`Failed to load frame ${index} at ${img.src}`);
        loadNextImage(index + 1); 
      };

      const frameNumber = String(index).padStart(4, '0');
      img.src = `${imagePathPrefix}${frameNumber}.webp`;
    };

    loadNextImage(1); 

    return () => {}; 
  }, [frameCount, imagePathPrefix, initialLoadComplete]);

  // Mouse-Controlled Frame Cycling Functions
  const startMouseCycling = useCallback((currentFrame: number, mouseX: number) => {
    if (isMouseCyclingRef.current) {
      return;
    }

    setIsMouseCycling(true);
    isMouseCyclingRef.current = true;
    setBaseFrame(currentFrame);
    mouseFrameOffsetRef.current = 0;
    lastMouseXRef.current = mouseX;
  }, []);

  const updateMouseCycling = useCallback((mouseX: number) => {
    if (!imageRef.current) {
      return;
    }

    // Calculate mouse movement delta
    const mouseDelta = mouseX - lastMouseXRef.current;
    lastMouseXRef.current = mouseX;

    // Sensitivity for frame cycling (25px movement = 1 frame)
    const sensitivity = 25;
    const maxOffset = 8; // ±8 frames as requested

    // Accumulate frame offset based on mouse movement
    mouseFrameOffsetRef.current += mouseDelta / sensitivity;

    // Clamp to ±8 frame range
    mouseFrameOffsetRef.current = Math.max(-maxOffset, Math.min(maxOffset, mouseFrameOffsetRef.current));

    // Calculate target frame
    const targetFrame = Math.round(baseFrame + mouseFrameOffsetRef.current);
    const clampedFrame = Math.max(1, Math.min(frameCount, targetFrame));


    // Update image source
    const frameNumber = String(clampedFrame).padStart(4, '0');
    imageRef.current.src = `${imagePathPrefix}${frameNumber}.webp`;
  }, [baseFrame, frameCount, imagePathPrefix]);

  const stopMouseCycling = useCallback(() => {
    setIsMouseCycling(false);
    isMouseCyclingRef.current = false;
    mouseFrameOffsetRef.current = 0;

    // Return to base frame
    if (imageRef.current && baseFrame) {
      const frameNumber = String(baseFrame).padStart(4, '0');
      imageRef.current.src = `${imagePathPrefix}${frameNumber}.webp`;
    }
  }, [baseFrame, imagePathPrefix]);

  // Enhanced Zoomed-In Parallax Effect with Frame Cycling
  useEffect(() => {
    if (isCardActive) {
      // Different parallax intensities for frame 0 vs text cards
      const maxTranslate = isAtFrameZero ? 40 : 70; // More dramatic for text cards
      const maxRotation = isAtFrameZero ? 2 : 5; // More rotation for text cards
      const baseZoom = isAtFrameZero ? 1.05 : 1.12; // Higher zoom for text cards

      // Dynamic zoom based on mouse distance from center
      const mouseDistance = Math.sqrt(mousePosition.x * mousePosition.x + mousePosition.y * mousePosition.y);
      const zoomMultiplier = isAtFrameZero ? 0.03 : 0.08; // More dynamic zoom for text cards
      const dynamicZoom = baseZoom + (mouseDistance * zoomMultiplier);

      // Enhanced translation with easing for smoother movement
      const translateX = -mousePosition.x * maxTranslate;
      const translateY = -mousePosition.y * maxTranslate;

      // More pronounced rotation for immersive effect
      const rotateX = mousePosition.y * maxRotation;
      const rotateY = -mousePosition.x * maxRotation;

      // Add subtle Z-axis translation for depth
      const translateZ = mouseDistance * 10;

      // Update mouse cycling if active
      if (isMouseCyclingRef.current) {
        const screenX = (mousePosition.x + 1) * (window.innerWidth / 2); // Convert -1 to 1 range to pixel coordinates
        updateMouseCycling(screenX);
      }

      setTransformStyle({
        transform: `
          translate3d(${translateX}px, ${translateY}px, ${translateZ}px)
          rotateX(${rotateX}deg)
          rotateY(${rotateY}deg)
          scale(${dynamicZoom})
        `,
        transition: 'transform 0.12s ease-out', // Slightly faster for more responsive feel
        // Add breathing animation
        animation: 'breathe 4s ease-in-out infinite',
        transformOrigin: 'center center', // Ensure scaling from center
      });
    } else {
      // Reset transform when the card is inactive with subtle breathing
      setTransformStyle({
        transform: 'translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg) scale(1)',
        transition: 'transform 0.8s ease-out',
        animation: 'subtleBreath 6s ease-in-out infinite',
        transformOrigin: 'center center',
      });
    }
  }, [isCardActive, mousePosition, updateMouseCycling, isAtFrameZero]);

  // Function to find the next/previous frame stop
  const findNextFrameStop = (currentFrame: number, scrollDirection: 'up' | 'down'): number | null => {
    const stops = magneticStopsRef.current;
    const frameBuffer = Math.ceil(frameRate * 0.2); 

    if (scrollDirection === 'down') {
      for (const stop of stops) {
        if (stop > currentFrame + frameBuffer) {
          return stop;
        }
      }
    } else {
      for (let i = stops.length - 1; i >= 0; i--) {
        const stop = stops[i];
        if (stop < currentFrame - frameBuffer) {
          return stop;
        }
      }
    }

    return null;
  };

  const startAutoAdvance = (targetFrame: number) => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const currentScroll = window.scrollY;

    const baseTargetPosition = ((targetFrame / frameCount) * scrollableHeight);
    const scrollLoops = Math.floor(currentScroll / scrollableHeight);
    const targetAutoAdvancePosition = baseTargetPosition + (scrollLoops * scrollableHeight);

    isAutoAdvancingRef.current = true;
    autoAdvanceStartTimeRef.current = Date.now();
    autoAdvanceStartPositionRef.current = currentScroll;
    
    const advanceDuration = 800;

    const animationTick = () => {
        if (!isAutoAdvancingRef.current) return;

        const elapsed = Date.now() - autoAdvanceStartTimeRef.current;
        const progress = Math.min(elapsed / advanceDuration, 1);

        const easedProgress = progress < 0.5 
            ? 2 * progress * progress 
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;

        const startPosition = autoAdvanceStartPositionRef.current;
        const currentTargetScroll = startPosition + (targetAutoAdvancePosition - startPosition) * easedProgress;

        window.scrollTo(0, currentTargetScroll);
        lastRealScrollRef.current = currentTargetScroll;

        if (progress < 1) {
            requestAnimationFrame(animationTick);
        } else {
            isAutoAdvancingRef.current = false;
        }
    };

    requestAnimationFrame(animationTick);
  };

  // PATCHED for Infinite Scroll Jump
  const handleScroll = useCallback(() => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const currentScroll = window.scrollY;
    const scrollDelta = currentScroll - lastRealScrollRef.current;
    
    // 1. Infinite Scroll Boundary Detection & Reset
    const scrollBuffer = 50; 

    if (currentScroll <= scrollBuffer && scrollDelta < 0) {
      // Scrolling UP near the top: Jump to the bottom
      window.scrollTo(0, scrollableHeight);
      lastRealScrollRef.current = scrollableHeight;
      return; 
    } 
    
    if (currentScroll >= scrollableHeight - scrollBuffer && scrollDelta > 0) {
      // Scrolling DOWN near the bottom: Jump to the top
      window.scrollTo(0, 0);
      lastRealScrollRef.current = 0;
      return; 
    }
    // END Infinite Scroll Jump

    // 2. Magnetic Scroll Logic (runs ONLY if no jump occurred)
    if (isAutoAdvancingRef.current && Math.abs(scrollDelta) > 2) {
      isAutoAdvancingRef.current = false;
    }

    if (!isAutoAdvancingRef.current && Math.abs(scrollDelta) > 1) {
      const scrollFraction = currentScroll / scrollableHeight;
      const loopedScrollFraction = scrollFraction % 1;
      const currentFrame = Math.floor(frameCount * loopedScrollFraction);
      const scrollDirection = scrollDelta > 0 ? 'down' : 'up';
      const nextStopFrame = findNextFrameStop(currentFrame, scrollDirection);

      if (nextStopFrame !== null) {
        startAutoAdvance(nextStopFrame);
      }
    }

    lastRealScrollRef.current = currentScroll;
  }, [frameCount]);

  // Main Effect for scroll listener and animation loop
  useEffect(() => {
    let targetFrame = 1;
    let lastMagneticFrame = -1;
    let pauseStartTime = 0;
    const pauseDelay = 0.5; // Wait 1.5 seconds before starting frame cycling

    const animationLoop = (currentTime: number) => {
      if (currentTime - lastFrameTimeRef.current < frameDuration) {
        animationIdRef.current = requestAnimationFrame(animationLoop);
        return;
      }

      lastFrameTimeRef.current = currentTime;

      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollFraction = window.scrollY / scrollableHeight;

      const loopedScrollFraction = scrollFraction % 1;
      const baseFrameIndex = Math.floor(frameCount * loopedScrollFraction);

      const newTargetFrame = Math.min(
          frameCount,
          Math.max(1, baseFrameIndex + 1)
      );

      // Check if we're at a magnetic stop
      const isAtMagneticStop = magneticStopsRef.current.some(stop =>
        Math.abs(newTargetFrame - stop) <= 2
      );

      if (newTargetFrame !== targetFrame) {
        targetFrame = newTargetFrame;

        // Update base frame for mouse cycling
        setBaseFrame(targetFrame);

        // Only update image source if not currently mouse cycling
        if (imageRef.current && !isMouseCyclingRef.current) {
          const frameNumber = String(targetFrame).padStart(4, '0');
          imageRef.current.src = `${imagePathPrefix}${frameNumber}.webp`;
        }

        const frameTime = targetFrame / frameRate;
        const event = new CustomEvent('frameTimeUpdate', {
          detail: { currentTime: frameTime }
        });
        window.dispatchEvent(event);

        // Reset pause timer when frame changes
        lastMagneticFrame = -1;
        pauseStartTime = 0;
      }

      // Enable mouse cycling when cards are active (paused frames)
      if (isCardActive && !isMouseCyclingRef.current) {
        const screenX = window.innerWidth / 2; // Start from center
        startMouseCycling(targetFrame, screenX);
      } else if (!isCardActive && isMouseCyclingRef.current) {
        // Stop mouse cycling when cards become inactive
        stopMouseCycling();
      }

      animationIdRef.current = requestAnimationFrame(animationLoop);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    animationIdRef.current = requestAnimationFrame(animationLoop);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      // Clean up mouse cycling
      if (isMouseCyclingRef.current) {
        stopMouseCycling();
      }
    };
  }, [frameCount, frameRate, frameDuration, imagePathPrefix, handleScroll, isCardActive, startMouseCycling, stopMouseCycling]);

  return (
  	<>
  	  <img
  	    ref={imageRef}
  	    className="scroll-image"
  	    alt="Animated sequence"
  	    style={{
  	      position: 'fixed',
  	      top: 0,
  	      left: 0,
  	      width: '100%',
  	      height: '100%',
  	      objectFit: 'cover',
  	      zIndex: 0,
  	      opacity: 1, 
          // Use the calculated transform style
          ...transformStyle, // NEW
  	    }}
  	    src={`${imagePathPrefix}0001.webp`} 
  	  />
  	</>
  );
};

export default ScrollFrameSequence;