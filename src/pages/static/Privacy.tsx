import React from 'react';
import { motion } from 'framer-motion';
import Navigation from '../../components/Navigation';
import '../../App.css';

const Privacy: React.FC = () => {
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
          <h1>Privacy Policy</h1>
          <p>Learn how we protect your data and respect your privacy while using our platform</p>
        </motion.div>

        <motion.div
          className="coming-soon-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="placeholder-message">
            <h2>Privacy Policy Coming Soon</h2>
            <p>We're finalizing our comprehensive privacy policy to ensure transparency and data protection compliance!</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Privacy;