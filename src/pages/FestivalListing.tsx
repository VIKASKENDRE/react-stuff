import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Trophy, ChevronRight } from 'lucide-react';
import Navigation from '../components/Navigation';
import '../App.css';

interface Festival {
  id: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  bannerImage: string;
  contestCount: number;
  status: 'active' | 'upcoming' | 'ended';
}

const FestivalListing: React.FC = () => {
  // Mock data - would come from API
  const festivals: Festival[] = [
    {
      id: '1',
      name: 'Global AI Film Festival 2024',
      description: 'Showcase the future of storytelling with AI-enhanced filmmaking techniques and innovative digital narratives.',
      startDate: '2024-03-15',
      endDate: '2024-06-30',
      bannerImage: '/api/placeholder/400/250',
      contestCount: 5,
      status: 'active'
    },
    {
      id: '2',
      name: 'Brand Storytelling Championship',
      description: 'Connect with leading global brands and create compelling stories that resonate with international audiences.',
      startDate: '2024-04-01',
      endDate: '2024-07-15',
      bannerImage: '/api/placeholder/400/250',
      contestCount: 8,
      status: 'active'
    },
    {
      id: '3',
      name: 'Emerging Filmmakers Showcase',
      description: 'A platform for new talent to gain recognition and connect with industry professionals worldwide.',
      startDate: '2024-05-01',
      endDate: '2024-08-30',
      bannerImage: '/api/placeholder/400/250',
      contestCount: 3,
      status: 'upcoming'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'var(--highlight-gold)';
      case 'upcoming': return '#4CAF50';
      case 'ended': return '#757575';
      default: return 'var(--highlight-gold)';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Active';
      case 'upcoming': return 'Coming Soon';
      case 'ended': return 'Ended';
      default: return 'Active';
    }
  };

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
          <h1>Film Festivals & Contests</h1>
          <p>Discover exciting opportunities to showcase your creativity and connect with global brands</p>
        </motion.div>

        <motion.div
          className="festivals-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {festivals.map((festival, index) => (
            <motion.div
              key={festival.id}
              className="festival-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="festival-banner">
                <div className="festival-banner-placeholder" />
                <div
                  className="festival-status"
                  style={{ backgroundColor: getStatusColor(festival.status) }}
                >
                  {getStatusText(festival.status)}
                </div>
              </div>

              <div className="festival-content">
                <h3>{festival.name}</h3>
                <p>{festival.description}</p>

                <div className="festival-meta">
                  <div className="meta-item">
                    <Calendar size={16} />
                    <span>{new Date(festival.startDate).toLocaleDateString()} - {new Date(festival.endDate).toLocaleDateString()}</span>
                  </div>
                  <div className="meta-item">
                    <Trophy size={16} />
                    <span>{festival.contestCount} Contest{festival.contestCount !== 1 ? 's' : ''}</span>
                  </div>
                </div>

                <motion.button
                  className="view-festival-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>View Festival</span>
                  <ChevronRight size={18} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default FestivalListing;