import React from 'react';
import { motion } from 'framer-motion';

interface ContentWidgetProps {
  id: string;
  title: string;
  subtitle?: string;
  content: string;
  isActive: boolean;
  buttons?: {
    primary?: { text: string; action: () => void };
    secondary?: { text: string; action: () => void };
  };
}

const ContentWidget: React.FC<ContentWidgetProps> = ({
  id,
  title,
  subtitle,
  content,
  isActive,
  buttons
}) => {
  const variants = {
    hidden: {
      opacity: 0,
      scale: 0.9,
      y: 30
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0
    }
  };

  const childVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      className={`content-widget ${isActive ? 'active' : ''}`}
      initial="hidden"
      animate={isActive ? "visible" : "hidden"}
      variants={variants}
      transition={{
        duration: 0.7,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
    >
      {subtitle ? (
        <motion.h2
          variants={childVariants}
          transition={{ delay: 0.1, duration: 0.8 }}
        >
          {subtitle}
        </motion.h2>
      ) : (
        <motion.h1
          variants={childVariants}
          transition={{ delay: 0.1, duration: 0.8 }}
        >
          {title}
        </motion.h1>
      )}

      <motion.p
        variants={childVariants}
        transition={{ delay: 0.35, duration: 0.8 }}
      >
        {content}
      </motion.p>

      {buttons && (
        <motion.div
          className="cta-buttons"
          variants={childVariants}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          {buttons.primary && (
            <button
              className="cta-button primary"
              onClick={buttons.primary.action}
            >
              {buttons.primary.text}
            </button>
          )}
          {buttons.secondary && (
            <button
              className="cta-button secondary"
              onClick={buttons.secondary.action}
            >
              {buttons.secondary.text}
            </button>
          )}
        </motion.div>
      )}
    </motion.div>
  );
};

export default ContentWidget;