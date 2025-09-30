import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TextOverlayProps {
  text: string | null;
  subtitle?: string | null;
  content?: string | null;
  expandedContent?: string | null;
}

const TextOverlay: React.FC<TextOverlayProps> = ({ text, subtitle, content, expandedContent }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (isExpanded) {
        setIsExpanded(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isExpanded]);

  useEffect(() => {
    if (!text) {
      setIsExpanded(false);
    }
  }, [text]);

  return (
    <div className="text-overlay">
      <AnimatePresence mode="wait">
        {text && (
          <motion.div
            key={text}
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: isExpanded ? 1.1 : 1,
              height: isExpanded ? 'auto' : 'auto'
            }}
            exit={{ opacity: 0, y: -20 }}
            transition={{
              duration: 0.8,
              ease: [0.25, 0.46, 0.45, 0.94]
            }}
            className={`text-overlay-content ${isExpanded ? 'expanded' : ''}`}
            onMouseEnter={() => setIsExpanded(true)}
            onMouseLeave={() => setIsExpanded(false)}
          >
            {subtitle && (
              <motion.p
                className="text-overlay-subtitle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                {subtitle}
              </motion.p>
            )}
            <motion.h2
              className="text-overlay-title"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.8 }}
            >
              {text}
            </motion.h2>

            <AnimatePresence>
              {!isExpanded && content && (
                <motion.p
                  className="text-overlay-content-text"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                >
                  {content}
                </motion.p>
              )}

              {isExpanded && expandedContent && (
                <motion.div
                  className="text-overlay-expanded"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                  <p className="text-overlay-expanded-text">
                    {expandedContent}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TextOverlay;