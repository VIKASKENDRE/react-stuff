import React from 'react';
import { motion } from 'framer-motion';
import Navigation from '../../components/Navigation';
import '../../App.css';

const Terms: React.FC = () => {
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
          <h1>Terms of Service</h1>
          <p>Understand the terms and conditions for using the Aha Movement platform and services</p>
        </motion.div>

        <motion.div
          className="coming-soon-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="placeholder-message">
            <h2>Terms of Service Coming Soon</h2>
            <p>We're preparing clear and fair terms of service that protect both creators and platform users!</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Terms;