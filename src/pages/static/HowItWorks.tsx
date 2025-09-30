import React from 'react';
import { motion } from 'framer-motion';
import Navigation from '../../components/Navigation';
import '../../App.css';

const HowItWorks: React.FC = () => {
  return (
    <div className="festival-listing-page">
      <Navigation />

      <div className="page-container">
        <motion.div
          className="page-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>How It Works</h1>
          <p>Discover the simple steps to participate in contests, connect with brands, and showcase your creativity</p>
        </motion.div>

        <motion.div
          className="coming-soon-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="placeholder-message">
            <h2>How It Works Guide Coming Soon</h2>
            <p>We're creating an interactive guide with step-by-step instructions, video tutorials, and success stories!</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HowItWorks;