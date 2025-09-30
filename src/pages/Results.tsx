import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useParams } from 'react-router-dom';
import {
  Trophy,
  Medal,
  Award,
  Calendar,
  Users,
  Play,
  ExternalLink,
  Filter,
  Star,
  Eye,
  Heart,
  Crown
} from 'lucide-react';
import Navigation from '../components/Navigation';
import '../App.css';

interface Winner {
  id: string;
  rank: number;
  title: string;
  director: string;
  country: string;
  thumbnailUrl: string;
  description: string;
  views: number;
  likes: number;
  category: string;
  prize: string;
  videoUrl?: string;
}

interface Contest {
  id: string;
  title: string;
  brand: string;
  completedDate: string;
  totalSubmissions: number;
  totalPrize: string;
  category: string;
  status: 'completed' | 'judging' | 'upcoming';
  winners: Winner[];
}

const Results: React.FC = () => {
  const { festivalId } = useParams();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedContest, setSelectedContest] = useState<string | null>(null);

  // Mock data - in real app, fetch from API
  const contests: Contest[] = [
    {
      id: '1',
      title: 'Spring Tech Innovation Challenge',
      brand: 'TechCorp',
      completedDate: '2024-03-15',
      totalSubmissions: 156,
      totalPrize: '$25,000',
      category: 'Technology',
      status: 'completed',
      winners: [
        {
          id: '1',
          rank: 1,
          title: 'AI in Everyday Life',
          director: 'Sarah Chen',
          country: 'United States',
          thumbnailUrl: '/api/placeholder/400/225',
          description: 'A compelling documentary showcasing how AI seamlessly integrates into our daily routines.',
          views: 15420,
          likes: 892,
          category: 'Documentary',
          prize: '$10,000',
          videoUrl: '#'
        },
        {
          id: '2',
          rank: 2,
          title: 'Digital Dreams',
          director: 'Marco Rodriguez',
          country: 'Spain',
          thumbnailUrl: '/api/placeholder/400/225',
          description: 'A futuristic narrative exploring the relationship between humans and technology.',
          views: 12350,
          likes: 756,
          category: 'Narrative',
          prize: '$7,500',
          videoUrl: '#'
        },
        {
          id: '3',
          rank: 3,
          title: 'Code Warriors',
          director: 'Yuki Tanaka',
          country: 'Japan',
          thumbnailUrl: '/api/placeholder/400/225',
          description: 'An animated adventure following young programmers saving the digital world.',
          views: 9880,
          likes: 634,
          category: 'Animation',
          prize: '$5,000',
          videoUrl: '#'
        }
      ]
    },
    {
      id: '2',
      title: 'Sustainable Future Documentary Series',
      brand: 'EcoGlobal',
      completedDate: '2024-02-28',
      totalSubmissions: 89,
      totalPrize: '$15,000',
      category: 'Environmental',
      status: 'completed',
      winners: [
        {
          id: '4',
          rank: 1,
          title: 'Ocean Guardians',
          director: 'Emma Thompson',
          country: 'United Kingdom',
          thumbnailUrl: '/api/placeholder/400/225',
          description: 'Following marine biologists working to protect endangered ocean ecosystems.',
          views: 18750,
          likes: 1205,
          category: 'Documentary',
          prize: '$8,000',
          videoUrl: '#'
        },
        {
          id: '5',
          rank: 2,
          title: 'Green Cities',
          director: 'Luis Santos',
          country: 'Brazil',
          thumbnailUrl: '/api/placeholder/400/225',
          description: 'Exploring innovative urban sustainability initiatives across Latin America.',
          views: 11200,
          likes: 687,
          category: 'Documentary',
          prize: '$4,500',
          videoUrl: '#'
        }
      ]
    },
    {
      id: '3',
      title: 'Youth Voices Music Video Challenge',
      brand: 'SoundWave Records',
      completedDate: '2024-01-20',
      totalSubmissions: 234,
      totalPrize: '$20,000',
      category: 'Music',
      status: 'completed',
      winners: [
        {
          id: '6',
          rank: 1,
          title: 'Rhythm of Change',
          director: 'Zara Ali',
          country: 'Pakistan',
          thumbnailUrl: '/api/placeholder/400/225',
          description: 'A powerful music video about social change and youth empowerment.',
          views: 25600,
          likes: 1834,
          category: 'Music Video',
          prize: '$10,000',
          videoUrl: '#'
        }
      ]
    }
  ];

  const categories = ['all', 'Technology', 'Environmental', 'Music', 'Documentary', 'Animation'];

  const filteredContests = selectedCategory === 'all'
    ? contests
    : contests.filter(contest => contest.category.toLowerCase() === selectedCategory.toLowerCase());

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="text-yellow-500" size={24} />;
      case 2:
        return <Medal className="text-gray-400" size={24} />;
      case 3:
        return <Award className="text-amber-600" size={24} />;
      default:
        return <Trophy className="text-blue-500" size={20} />;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-400 to-yellow-600';
      case 2:
        return 'bg-gradient-to-r from-gray-300 to-gray-500';
      case 3:
        return 'bg-gradient-to-r from-amber-400 to-amber-600';
      default:
        return 'bg-gradient-to-r from-blue-400 to-blue-600';
    }
  };

  const displayedContest = selectedContest
    ? contests.find(c => c.id === selectedContest)
    : filteredContests[0];

  return (
    <div style={{
      position: 'relative',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #000000 0%, #1a1a1a 50%, #000000 100%)',
      overflow: 'hidden'
    }}>
      {/* Animated Background */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: `
          radial-gradient(circle at 20% 50%, rgba(255, 193, 7, 0.15) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(255, 215, 0, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 40% 80%, rgba(255, 193, 7, 0.1) 0%, transparent 50%)
        `,
        animation: 'breathe 4s ease-in-out infinite',
        zIndex: 0,
      }} />

      {/* Floating Particles */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'fixed',
            width: Math.random() * 4 + 2 + 'px',
            height: Math.random() * 4 + 2 + 'px',
            background: `rgba(255, 193, 7, ${Math.random() * 0.6 + 0.2})`,
            borderRadius: '50%',
            zIndex: 1,
          }}
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            opacity: 0,
          }}
          animate={{
            y: [null, -100],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 4 + 3,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        />
      ))}

      <Navigation />

      <div style={{
        position: 'relative',
        zIndex: 2,
        padding: '8rem 2rem 4rem',
        maxWidth: '1400px',
        margin: '0 auto',
      }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            textAlign: 'center',
            marginBottom: '4rem',
          }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100px',
              height: '100px',
              background: 'linear-gradient(135deg, #FFD700, #FFC107)',
              borderRadius: '50%',
              marginBottom: '2rem',
              boxShadow: '0 15px 40px rgba(255, 193, 7, 0.3)',
            }}
          >
            <Trophy size={48} color="#000" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{
              fontSize: '3.5rem',
              fontWeight: '800',
              margin: '0 0 1rem 0',
              background: 'linear-gradient(90deg, #FFD700, #FFC107, #FFD700)',
              backgroundSize: '200% 200%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animation: 'shimmer 3s ease-in-out infinite',
            }}
          >
            Contest Results
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            style={{
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '1.3rem',
              fontWeight: '400',
              maxWidth: '600px',
              margin: '0 auto',
            }}
          >
            Celebrating the most innovative and creative submissions from our global filmmaker community
          </motion.p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '20px',
            padding: '2rem',
            marginBottom: '3rem',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
          }}
        >
          {/* Category Filters */}
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{
              color: '#FFD700',
              fontSize: '1.2rem',
              fontWeight: '600',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}>
              <Filter size={20} />
              Filter by Category
            </h3>
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
            }}>
              {categories.map((category) => (
                <motion.button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    padding: '0.75rem 1.5rem',
                    background: selectedCategory === category
                      ? 'linear-gradient(135deg, #FFD700, #FFC107)'
                      : 'rgba(255, 255, 255, 0.05)',
                    border: `1px solid ${selectedCategory === category ? '#FFD700' : 'rgba(255, 255, 255, 0.1)'}`,
                    borderRadius: '12px',
                    color: selectedCategory === category ? '#000' : 'rgba(255, 255, 255, 0.9)',
                    fontSize: '0.9rem',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    backdropFilter: 'blur(10px)',
                    boxShadow: selectedCategory === category ? '0 6px 20px rgba(255, 193, 7, 0.3)' : 'none',
                  }}
                >
                  {category === 'all' ? 'All Categories' : category}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Contest Selector */}
          <div>
            <h3 style={{
              color: '#FFD700',
              fontSize: '1.2rem',
              fontWeight: '600',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}>
              <Trophy size={20} />
              Select Contest
            </h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
              gap: '1rem',
            }}>
              {filteredContests.map((contest) => {
                const isActive = (!selectedContest && filteredContests[0].id === contest.id) || selectedContest === contest.id;
                return (
                  <motion.button
                    key={contest.id}
                    onClick={() => setSelectedContest(contest.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                      padding: '1.5rem',
                      background: isActive
                        ? 'rgba(255, 193, 7, 0.1)'
                        : 'rgba(255, 255, 255, 0.03)',
                      border: `1px solid ${isActive ? 'rgba(255, 193, 7, 0.3)' : 'rgba(255, 255, 255, 0.08)'}`,
                      borderRadius: '16px',
                      color: 'white',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      backdropFilter: 'blur(10px)',
                      boxShadow: isActive ? '0 8px 30px rgba(255, 193, 7, 0.2)' : 'none',
                    }}
                  >
                    <h4 style={{
                      margin: '0 0 0.5rem 0',
                      fontSize: '1.1rem',
                      fontWeight: '600',
                      color: isActive ? '#FFD700' : 'white',
                    }}>
                      {contest.title}
                    </h4>
                    <p style={{
                      margin: '0 0 1rem 0',
                      fontSize: '0.9rem',
                      color: 'rgba(255, 255, 255, 0.7)',
                    }}>
                      {contest.brand} • {new Date(contest.completedDate).toLocaleDateString()}
                    </p>
                    <div style={{
                      display: 'flex',
                      gap: '1rem',
                      fontSize: '0.8rem',
                      color: 'rgba(255, 255, 255, 0.6)',
                    }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Users size={12} /> {contest.totalSubmissions} submissions
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Trophy size={12} /> {contest.totalPrize}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Contest Results */}
        {displayedContest && (
          <motion.div
            key={displayedContest.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '20px',
              padding: '3rem',
              marginBottom: '3rem',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
            }}
          >
            {/* Contest Header */}
            <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
              <h2 style={{
                fontSize: '2.5rem',
                fontWeight: '700',
                margin: '0 0 1rem 0',
                color: '#FFD700',
              }}>
                {displayedContest.title}
              </h2>
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '2rem',
                flexWrap: 'wrap',
                fontSize: '1rem',
                color: 'rgba(255, 255, 255, 0.8)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Calendar size={16} />
                  <span>Completed: {new Date(displayedContest.completedDate).toLocaleDateString()}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Users size={16} />
                  <span>{displayedContest.totalSubmissions} submissions</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Trophy size={16} />
                  <span>{displayedContest.totalPrize} in prizes</span>
                </div>
              </div>
            </div>

            {/* Winners Grid */}
            <div>
              <h3 style={{
                fontSize: '2rem',
                fontWeight: '600',
                margin: '0 0 2rem 0',
                color: '#FFD700',
                textAlign: 'center',
              }}>
                🏆 Winners
              </h3>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                gap: '2rem',
              }}>
                {displayedContest.winners.map((winner, index) => (
                  <motion.div
                    key={winner.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      backdropFilter: 'blur(15px)',
                      WebkitBackdropFilter: 'blur(15px)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '20px',
                      padding: '2rem',
                      position: 'relative',
                      overflow: 'hidden',
                      boxShadow: '0 15px 40px rgba(0, 0, 0, 0.2)',
                    }}
                  >
                    {/* Rank Badge */}
                    <div style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      background: winner.rank === 1 ? 'linear-gradient(135deg, #FFD700, #FFC107)' :
                                 winner.rank === 2 ? 'linear-gradient(135deg, #C0C0C0, #A8A8A8)' :
                                 'linear-gradient(135deg, #CD7F32, #B8860B)',
                      borderRadius: '50%',
                      width: '60px',
                      height: '60px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexDirection: 'column',
                      color: '#000',
                      fontWeight: 'bold',
                      fontSize: '0.8rem',
                      boxShadow: '0 8px 20px rgba(0, 0, 0, 0.3)',
                    }}>
                      {getRankIcon(winner.rank)}
                      <span style={{ fontSize: '0.7rem', marginTop: '2px' }}>#{winner.rank}</span>
                    </div>

                    {/* Video Thumbnail */}
                    <div style={{
                      position: 'relative',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      marginBottom: '1.5rem',
                      aspectRatio: '16/9',
                    }}>
                      <img
                        src={winner.thumbnailUrl}
                        alt={winner.title}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjIyNSIgdmlld0JveD0iMCAwIDQwMCAyMjUiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjI1IiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNzUgOTVIMjI1VjEzMEgxNzVWOTVaIiBmaWxsPSIjOUI5QkExIi8+CjxwYXRoIGQ9Ik0yMDAgMTA1TDIxNSAxMjBIMTg1TDIwMCAxMDVaIiBmaWxsPSIjOUI5QkExIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOUI5QkExIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiPlZpZGVvIFRodW1ibmFpbDwvdGV4dD4KPC9zdmc+';
                        }}
                      />
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        style={{
                          position: 'absolute',
                          top: '50%',
                          left: '50%',
                          transform: 'translate(-50%, -50%)',
                          background: 'rgba(255, 193, 7, 0.9)',
                          borderRadius: '50%',
                          width: '60px',
                          height: '60px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          boxShadow: '0 8px 20px rgba(0, 0, 0, 0.3)',
                        }}
                      >
                        <Play size={24} color="#000" />
                      </motion.div>
                    </div>

                    {/* Winner Info */}
                    <div>
                      <h4 style={{
                        fontSize: '1.3rem',
                        fontWeight: '600',
                        margin: '0 0 0.5rem 0',
                        color: '#FFD700',
                      }}>
                        {winner.title}
                      </h4>
                      <p style={{
                        margin: '0 0 0.25rem 0',
                        fontSize: '1rem',
                        color: 'rgba(255, 255, 255, 0.9)',
                        fontWeight: '500',
                      }}>
                        by {winner.director}
                      </p>
                      <p style={{
                        margin: '0 0 1rem 0',
                        fontSize: '0.9rem',
                        color: 'rgba(255, 255, 255, 0.7)',
                      }}>
                        {winner.country}
                      </p>
                      <p style={{
                        margin: '0 0 1.5rem 0',
                        fontSize: '0.9rem',
                        color: 'rgba(255, 255, 255, 0.8)',
                        lineHeight: '1.5',
                      }}>
                        {winner.description}
                      </p>

                      {/* Stats */}
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: '1.5rem',
                        padding: '1rem',
                        background: 'rgba(255, 255, 255, 0.03)',
                        borderRadius: '12px',
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255, 255, 255, 0.7)' }}>
                          <Eye size={14} />
                          <span>{winner.views.toLocaleString()}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255, 255, 255, 0.7)' }}>
                          <Heart size={14} />
                          <span>{winner.likes.toLocaleString()}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#FFD700', fontWeight: '600' }}>
                          <Trophy size={14} />
                          <span>{winner.prize}</span>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div style={{ display: 'flex', gap: '1rem' }}>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          style={{
                            flex: 1,
                            padding: '0.75rem 1rem',
                            background: 'linear-gradient(135deg, #FFD700, #FFC107)',
                            border: 'none',
                            borderRadius: '10px',
                            color: '#000',
                            fontSize: '0.9rem',
                            fontWeight: '600',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem',
                            transition: 'all 0.3s ease',
                            boxShadow: '0 4px 15px rgba(255, 193, 7, 0.3)',
                          }}
                        >
                          <Play size={16} />
                          Watch Film
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          style={{
                            padding: '0.75rem 1rem',
                            background: 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            borderRadius: '10px',
                            color: 'rgba(255, 255, 255, 0.9)',
                            fontSize: '0.9rem',
                            fontWeight: '500',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem',
                            transition: 'all 0.3s ease',
                            backdropFilter: 'blur(10px)',
                          }}
                        >
                          <ExternalLink size={16} />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '20px',
            padding: '3rem',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
          }}
        >
          <h3 style={{
            fontSize: '2rem',
            fontWeight: '600',
            margin: '0 0 2rem 0',
            color: '#FFD700',
            textAlign: 'center',
          }}>
            📊 Contest Statistics
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem',
          }}>
            {[
              { icon: Trophy, value: contests.length, label: 'Completed Contests' },
              { icon: Users, value: contests.reduce((sum, contest) => sum + contest.totalSubmissions, 0), label: 'Total Submissions' },
              { icon: Award, value: contests.flatMap(c => c.winners).length, label: 'Winners Awarded' },
              { icon: Star, value: '$60,000', label: 'Total Prize Money' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + index * 0.1, duration: 0.5 }}
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '16px',
                  padding: '2rem',
                  textAlign: 'center',
                  transition: 'all 0.3s ease',
                }}
              >
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '60px',
                  height: '60px',
                  background: 'linear-gradient(135deg, #FFD700, #FFC107)',
                  borderRadius: '50%',
                  marginBottom: '1rem',
                  boxShadow: '0 8px 20px rgba(255, 193, 7, 0.3)',
                }}>
                  <stat.icon size={28} color="#000" />
                </div>
                <h4 style={{
                  fontSize: '2rem',
                  fontWeight: '700',
                  margin: '0 0 0.5rem 0',
                  color: '#FFD700',
                }}>
                  {stat.value}
                </h4>
                <p style={{
                  fontSize: '1rem',
                  color: 'rgba(255, 255, 255, 0.8)',
                  margin: 0,
                }}>
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Results;