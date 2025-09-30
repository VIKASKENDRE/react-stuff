import React, { useRef, useEffect, useCallback } from 'react';

const ScrollVideo: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const animationIdRef = useRef<number | undefined>(undefined);
  const lastFrameTimeRef = useRef<number>(0);
  const targetFrameRate = 24; // Match video framerate
  const frameDuration = 1000 / targetFrameRate; // ~41.67ms per frame
  const magneticStopsRef = useRef<number[]>([4, 8, 14.5, 16, 20]); // Text timestamps in seconds
  const isAutoAdvancingRef = useRef<boolean>(false);
  const autoAdvanceStartTimeRef = useRef<number>(0);
  const autoAdvanceStartPositionRef = useRef<number>(0);

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    const video = videoRef.current;

    if (!canvas || !video || !video.videoWidth || !video.videoHeight) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    // Enable image smoothing for better quality
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = 'high';

    const scale = Math.max(canvas.width / video.videoWidth, canvas.height / video.videoHeight);
    const x = (canvas.width / 2) - (video.videoWidth / 2) * scale;
    const y = (canvas.height / 2) - (video.videoHeight / 2) * scale;

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(video, x, y, video.videoWidth * scale, video.videoHeight * scale);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const video = videoRef.current;

    if (!canvas || !video) return;

    let isSeeking = false;
    let lastVideoFrame = -1;
    let lastRealScroll = window.scrollY;
    let targetAutoAdvancePosition: number | null = null;

    // Set canvas size
    const updateCanvasSize = () => {
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        render();
      }
    };

    updateCanvasSize();

    const handleVideoLoad = () => {
      if (video) {
        video.pause();
        render();
        animationIdRef.current = requestAnimationFrame((time) => animationLoop(time));
      }
    };

    const handleSeeked = () => {
      isSeeking = false;
      requestAnimationFrame(render);
    };

    video.addEventListener('loadedmetadata', handleVideoLoad);
    video.addEventListener('canplay', () => video.pause());
    video.addEventListener('seeked', handleSeeked);

    const findNextTextStop = (currentTime: number, scrollDirection: 'up' | 'down'): number | null => {
      const stops = magneticStopsRef.current;

      if (scrollDirection === 'down') {
        // Find the next stop that's ahead of current time
        for (const stop of stops) {
          if (stop > currentTime + 0.3) { // Reduced buffer for better detection
            return stop;
          }
        }
      } else {
        // Find the previous stop that's behind current time
        for (let i = stops.length - 1; i >= 0; i--) {
          const stop = stops[i];
          if (stop < currentTime - 0.3) { // Reduced buffer for better detection
            return stop;
          }
        }
      }

      return null; // No more stops in that direction
    };

    const startAutoAdvance = (targetTime: number) => {
      if (!video?.duration) return;

      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;

      // Calculate the target position based on the target time
      const baseTargetPosition = (targetTime / video.duration) * scrollableHeight;

      // Determine which "loop" we're currently in
      const currentLoop = Math.floor(currentScroll / scrollableHeight);

      // Calculate target position in the current loop context
      const targetInCurrentLoop = baseTargetPosition + (currentLoop * scrollableHeight);
      const targetInNextLoop = baseTargetPosition + ((currentLoop + 1) * scrollableHeight);

      // Choose the closer target
      const distanceToCurrent = Math.abs(targetInCurrentLoop - currentScroll);
      const distanceToNext = Math.abs(targetInNextLoop - currentScroll);

      targetAutoAdvancePosition = distanceToCurrent <= distanceToNext ? targetInCurrentLoop : targetInNextLoop;
      autoAdvanceStartPositionRef.current = currentScroll;

      isAutoAdvancingRef.current = true;
      autoAdvanceStartTimeRef.current = Date.now();
    };

    const handleScroll = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      const scrollDelta = currentScroll - lastRealScroll;

      // If user scrolls during auto-advance, override it
      if (isAutoAdvancingRef.current && Math.abs(scrollDelta) > 2) {
        isAutoAdvancingRef.current = false;
        targetAutoAdvancePosition = null;
      }

      // Normal scroll handling when not auto-advancing
      if (!isAutoAdvancingRef.current && Math.abs(scrollDelta) > 1) {
        // User initiated scroll - trigger auto-advance to next text
        if (video?.duration) {
          // Use the current scroll position to determine video time and find next stop
          const scrollFraction = currentScroll / scrollableHeight;
          const loopedScrollFraction = scrollFraction % 1; // Keep within 0-1 range for infinite loop
          const currentVideoTime = video.duration * loopedScrollFraction;
          const scrollDirection = scrollDelta > 0 ? 'down' : 'up';
          const nextStop = findNextTextStop(currentVideoTime, scrollDirection);

          if (nextStop !== null) {
            startAutoAdvance(nextStop);
          }
        }
      }

      lastRealScroll = currentScroll;
    };

    const animationLoop = (currentTime: number) => {
      // Throttle to match video framerate (24fps)
      if (currentTime - lastFrameTimeRef.current < frameDuration) {
        animationIdRef.current = requestAnimationFrame((time) => animationLoop(time));
        return;
      }

      lastFrameTimeRef.current = currentTime;
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;

      // Handle auto-advance animation
      if (isAutoAdvancingRef.current && targetAutoAdvancePosition !== null) {
        const elapsed = Date.now() - autoAdvanceStartTimeRef.current;
        const advanceDuration = 8000; // 8 seconds to reach target
        const progress = Math.min(elapsed / advanceDuration, 1);

        // Smoothly scroll the page to the target position
        const startPosition = autoAdvanceStartPositionRef.current;
        const currentTargetScroll = startPosition + (targetAutoAdvancePosition - startPosition) * progress;

        // Smooth scroll to the calculated position
        window.scrollTo(0, currentTargetScroll);

        if (progress >= 1) {
          // Auto-advance complete
          isAutoAdvancingRef.current = false;
          targetAutoAdvancePosition = null;
          // No automatic timeout - text stays until user scrolls again
        }
      }

      if (video && video.duration) {
        const scrollFraction = window.scrollY / scrollableHeight;

        // Create infinite scroll effect by looping the video
        // When user reaches the end, video continues from beginning
        const loopedScrollFraction = scrollFraction % 1;
        const videoTime = video.duration * loopedScrollFraction;

        // Calculate target frame based on video time
        const targetFrame = Math.floor(videoTime * targetFrameRate);

        // Only seek if we need to move to a different frame
        if (targetFrame !== lastVideoFrame && !isSeeking) {
          isSeeking = true;
          lastVideoFrame = targetFrame;

          // Ensure frame-accurate seeking
          const frameTime = targetFrame / targetFrameRate;
          video.currentTime = Math.min(frameTime, video.duration - 0.001);

          // Emit video time update event
          const event = new CustomEvent('videoTimeUpdate', {
            detail: { currentTime: frameTime }
          });
          window.dispatchEvent(event);
        }
      }

      animationIdRef.current = requestAnimationFrame(animationLoop);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateCanvasSize);

    return () => {
      if (video) {
        video.removeEventListener('loadedmetadata', handleVideoLoad);
        video.removeEventListener('canplay', () => video.pause());
        video.removeEventListener('seeked', handleSeeked);
      }
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateCanvasSize);
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
    };
  }, [render, frameDuration]);

  return (
    <>
      <video
        ref={videoRef}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        style={{ display: 'none' }}
        onLoadedData={() => {
          // Ensure video is ready for smooth playback
          if (videoRef.current) {
            videoRef.current.currentTime = 0;
          }
        }}
      >
        <source src="/ai_flow3_smooth.webm" type="video/webm" />
        <source src="/ai_flow3_smooth.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <canvas
        ref={canvasRef}
        className="video-canvas"
      />
    </>
  );
};

export default ScrollVideo;