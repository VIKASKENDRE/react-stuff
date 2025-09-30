import React from 'react';
import { motion } from 'framer-motion';
import Navigation from '../../components/Navigation';
import '../../App.css';

const About: React.FC = () => {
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
          <h1>About Aha Movement</h1>
          <p>Learn about our mission to connect creators with global opportunities and foster creative innovation</p>
        </motion.div>

        <motion.div
          className="coming-soon-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="placeholder-message">
            <h2>About Page Coming Soon</h2>
            <p>We're crafting our story to share our vision, mission, and the passionate team behind Aha Movement!</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;