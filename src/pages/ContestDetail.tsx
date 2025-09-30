import React from 'react';
import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';

const ContestDetail: React.FC = () => {
  return (
    <div className="contest-detail-page">
      <Navigation />
      <div className="page-container">
        <motion.div
          className="page-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>Contest Detail</h1>
          <p>Contest details and submission information coming soon</p>
        </motion.div>
      </div>
    </div>
  );
};

export default ContestDetail;