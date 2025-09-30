// HomePage.tsx

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LoadingScreen from '../components/LoadingScreen';
import Navigation from '../components/Navigation';
import ScrollFrameSequence from '../components/ScrollFrameSequence'; 
import TextOverlay from '../components/TextOverlay';
import ScrollIndicator from '../components/ScrollIndicator';
import '../App.css';

function HomePage() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeText, setActiveText] = useState<string | null>(null);
  const [activeSubtitle, setActiveSubtitle] = useState<string | null>(null);
  const [activeContent, setActiveContent] = useState<string | null>(null);
  const [activeExpandedContent, setActiveExpandedContent] = useState<string | null>(null);
  const [currentVideoTime, setCurrentVideoTime] = useState(0);
  const [isScrollPaused, setIsScrollPaused] = useState(false); 

  // NEW STATES for mouse tracking
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isScrolling, setIsScrolling] = useState(false);
  const [isAtFrameZero, setIsAtFrameZero] = useState(true);

  const widgets = useMemo(() => [
    {
      id: 'intro',
      title: 'Aha Movement',
      content: 'Connect filmmakers with global brands through creative storytelling opportunities.',
      expandedContent: 'Aha Movement is developing a web-based contest platform to connect filmmakers with global brands through creative storytelling opportunities. Our vision combines social media-like networking for filmmakers with contest-based project opportunities, enabling collaboration, showcasing talent, and creating pathways for working with high-profile brands.',
      videoTime: 4.0,
      displayDuration: 4.0
    },
    {
      id: 'contests',
      title: 'Discover Contests',
      subtitle: 'Brand-Sponsored Opportunities',
      content: 'Browse exciting contests from leading global brands.',
      expandedContent: 'Access active festivals and contests in a grid view. Each contest features brand-specific themes, detailed descriptions, deadlines, and prize information. Download comprehensive creative briefs and legal document packs including NDAs and release forms. Contest categories include AI, Live Action, and Non-fiction with international exposure opportunities.',
      videoTime: 8.0,
      displayDuration: 4.0
    },
    {
      id: 'platform',
      title: 'Streamlined Submission Process',
      subtitle: 'Built for Creators',
      content: 'Professional tools designed specifically for filmmakers.',
      expandedContent: 'Complete guided submission flow with film upload (file or link), legal document attachment, and comprehensive metadata entry. Download supporting assets including logos, footage, and brand materials. Track submission status from "Submitted" through "Judging" to "Result Published" in your personal dashboard.',
      videoTime: 14.5,
      displayDuration: 4.0
    },
    {
      id: 'community',
      title: 'Join a Global Community',
      subtitle: 'Network & Collaborate',
      content: 'Connect with fellow filmmakers and industry leaders.',
      expandedContent: 'Build your filmmaker profile and connect with a global network of creators. Showcase your work in our results gallery, compete in category-specific leaderboards, and gain recognition through international exposure. Receive automated notifications for submissions and results announcements.',
      videoTime: 16.0,
      displayDuration: 4.0
    },
    {
      id: 'showcase',
      title: 'Start Your Journey',
      subtitle: 'Join the Movement',
      content: 'Transform your creative vision into reality.',
      expandedContent: 'Ready to showcase your talent to global brands? Browse festivals, download creative briefs, submit your films, and compete for substantial prizes. Join thousands of filmmakers already working with high-profile brands through our platform. Your next big opportunity awaits.',
      videoTime: 20.0,
      displayDuration: 4.0,
      buttons: {
        primary: {
          text: 'View Active Contests',
          action: () => console.log('Navigate to contests')
        },
        secondary: {
          text: 'Create Account',
          action: () => console.log('Navigate to signup')
        }
      }
    }
  ], []);

  // NEW useEffect for mouse movement with throttling
  useEffect(() => {
    let throttleTimer: NodeJS.Timeout | null = null;

    const handleMouseMove = (event: MouseEvent) => {
      if (throttleTimer) return;

      throttleTimer = setTimeout(() => {
        // Normalize position to -1 to 1 (center is 0,0)
        const x = (event.clientX / window.innerWidth) * 2 - 1;
        const y = (event.clientY / window.innerHeight) * 2 - 1;
        setMousePosition({ x, y });
        throttleTimer = null;
      }, 16); // ~60fps throttling
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (throttleTimer) {
        clearTimeout(throttleTimer);
      }
    };
  }, []);

  // NEW useEffect for scroll detection
  useEffect(() => {
    let scrollTimer: NodeJS.Timeout | null = null;

    const handleScroll = () => {
      setIsScrolling(true);

      if (scrollTimer) {
        clearTimeout(scrollTimer);
      }

      scrollTimer = setTimeout(() => {
        setIsScrolling(false);
      }, 150); // Consider scrolling stopped after 150ms of no scroll events
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimer) {
        clearTimeout(scrollTimer);
      }
    };
  }, []);

  	useEffect(() => {
  	
  	const handleVideoTimeUpdate = (event: CustomEvent<{ currentTime: number }>) => {
  	  const videoTime = event.detail.currentTime;
  	  setCurrentVideoTime(videoTime);

  	  // Track if we're at frame 0 (beginning of video)
  	  setIsAtFrameZero(videoTime < 0.5); // Consider first 0.5 seconds as frame 0

  	  let foundWidget = null;
  	  
  	  // Loop backward to find the most recent widget that should be active
  	  for (let i = widgets.length - 1; i >= 0; i--) {
  	    const widget = widgets[i];
  	    
  	    // Check if the current time is past the widget's trigger time
  	    if (videoTime >= widget.videoTime - 0.1) { 
  	      foundWidget = widget;
  	      break;
  	    }
  	  }

  	  if (foundWidget) {
  	    setActiveText(foundWidget.title);
  	    setActiveSubtitle(foundWidget.subtitle || null);
  	    setActiveContent(foundWidget.content || null);
  	    setActiveExpandedContent(foundWidget.expandedContent || null);
  	  } else {
  	    setActiveText(null);
  	    setActiveSubtitle(null);
  	    setActiveContent(null);
  	    setActiveExpandedContent(null);
  	  }
  	};

  	window.addEventListener('frameTimeUpdate', handleVideoTimeUpdate as EventListener);

  	return () => {
  	  window.removeEventListener('frameTimeUpdate', handleVideoTimeUpdate as EventListener);
  	};
  }, [widgets]);

  // Determine if a card is currently displayed (and not scrolling) OR if we're at frame 0
  const isCardActive = (!!activeText || isAtFrameZero) && !isScrolling;


  return (
  	<div className="App">
  	  <AnimatePresence>
  	    {isLoading && (
  	      <LoadingScreen onComplete={() => setIsLoading(false)} />
  	    )}
  	  </AnimatePresence>

  	  <AnimatePresence>
  	    {!isLoading && (
  	      <motion.div
  	        initial={{ opacity: 0 }}
  	        animate={{ opacity: 1 }}
  	        transition={{ duration: 1 }}
  	        className="main-content"
  	      >
  	        <Navigation />

  	        {/* Pass new mouse/active state props */}
  	        <ScrollFrameSequence 
  	          imagePathPrefix="/frames/frame_" 
  	          frameCount={625} // Updated to 625
  	          frameRate={24}
  	          initialLoadComplete={() => setIsLoading(false)} 
            isCardActive={isCardActive} // NEW
            mousePosition={mousePosition} // NEW
            isAtFrameZero={isAtFrameZero} // NEW
  	        />

  	        <div className="film-overlay" />

  	        <div className="scroll-container" style={{ height: '500vh' }} />

  	        <TextOverlay
  	          text={activeText}
  	          subtitle={activeSubtitle}
  	          content={activeContent}
  	          expandedContent={activeExpandedContent}
  	        />

  	        <ScrollIndicator />
  	      </motion.div>
  	    )}
  	  </AnimatePresence>
  	</div>
  );
}

export default HomePage;