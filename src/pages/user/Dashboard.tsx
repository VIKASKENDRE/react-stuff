import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Film,
  Trophy,
  Calendar,
  Upload,
  User,
  Settings,
  BarChart3,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import Navigation from '../../components/Navigation';
import '../../App.css';

interface Submission {
  id: string;
  title: string;
  contest: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  deadline: string;
}

interface Contest {
  id: string;
  title: string;
  deadline: string;
  category: string;
  prize: string;
}

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'submissions' | 'contests' | 'profile'>('overview');

  // Mock data - in real app, fetch from API
  const submissions: Submission[] = [
    {
      id: '1',
      title: 'My Short Film',
      contest: 'Indie Film Challenge 2024',
      status: 'pending',
      submittedAt: '2024-03-15',
      deadline: '2024-04-15'
    },
    {
      id: '2',
      title: 'Urban Stories',
      contest: 'City Life Contest',
      status: 'approved',
      submittedAt: '2024-02-28',
      deadline: '2024-03-30'
    }
  ];

  const availableContests: Contest[] = [
    {
      id: '1',
      title: 'Spring Documentary Festival',
      deadline: '2024-05-01',
      category: 'Documentary',
      prize: '$5,000'
    },
    {
      id: '2',
      title: 'Youth Voices Competition',
      deadline: '2024-04-20',
      category: 'Short Film',
      prize: '$2,500'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock size={16} className="text-yellow-500" />;
      case 'approved':
        return <CheckCircle size={16} className="text-green-500" />;
      case 'rejected':
        return <AlertCircle size={16} className="text-red-500" />;
      default:
        return null;
    }
  };

  const renderOverview = () => (
    <div className="dashboard-overview">
      <div className="stats-grid">
        <motion.div
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="stat-icon">
            <Film size={24} />
          </div>
          <div className="stat-content">
            <h3>{submissions.length}</h3>
            <p>Total Submissions</p>
          </div>
        </motion.div>

        <motion.div
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="stat-icon">
            <Trophy size={24} />
          </div>
          <div className="stat-content">
            <h3>{submissions.filter(s => s.status === 'approved').length}</h3>
            <p>Approved</p>
          </div>
        </motion.div>

        <motion.div
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="stat-icon">
            <Calendar size={24} />
          </div>
          <div className="stat-content">
            <h3>{availableContests.length}</h3>
            <p>Open Contests</p>
          </div>
        </motion.div>
      </div>

      <div className="dashboard-sections">
        <motion.div
          className="dashboard-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3>Recent Submissions</h3>
          <div className="submissions-preview">
            {submissions.slice(0, 3).map((submission, index) => (
              <div key={submission.id} className="submission-item">
                <div className="submission-info">
                  <h4>{submission.title}</h4>
                  <p>{submission.contest}</p>
                </div>
                <div className="submission-status">
                  {getStatusIcon(submission.status)}
                  <span>{submission.status}</span>
                </div>
              </div>
            ))}
          </div>
          <Link to="#" className="view-all-btn" onClick={() => setActiveTab('submissions')}>
            View All Submissions
          </Link>
        </motion.div>

        <motion.div
          className="dashboard-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3>Available Contests</h3>
          <div className="contests-preview">
            {availableContests.slice(0, 2).map((contest, index) => (
              <div key={contest.id} className="contest-item">
                <div className="contest-info">
                  <h4>{contest.title}</h4>
                  <p>Prize: {contest.prize}</p>
                  <p>Deadline: {new Date(contest.deadline).toLocaleDateString()}</p>
                </div>
                <Link to={`/contest/${contest.id}`} className="contest-btn">
                  View Details
                </Link>
              </div>
            ))}
          </div>
          <Link to="/festivals" className="view-all-btn">
            Browse All Contests
          </Link>
        </motion.div>
      </div>
    </div>
  );

  const renderSubmissions = () => (
    <div className="submissions-section">
      <div className="section-header">
        <h3>My Submissions</h3>
        <Link to="/festivals" className="submit-btn">
          <Upload size={18} />
          New Submission
        </Link>
      </div>
      <div className="submissions-list">
        {submissions.map((submission, index) => (
          <motion.div
            key={submission.id}
            className="submission-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="submission-header">
              <h4>{submission.title}</h4>
              <div className="submission-status">
                {getStatusIcon(submission.status)}
                <span className={`status-badge status-${submission.status}`}>
                  {submission.status}
                </span>
              </div>
            </div>
            <div className="submission-details">
              <p><strong>Contest:</strong> {submission.contest}</p>
              <p><strong>Submitted:</strong> {new Date(submission.submittedAt).toLocaleDateString()}</p>
              <p><strong>Deadline:</strong> {new Date(submission.deadline).toLocaleDateString()}</p>
            </div>
            <div className="submission-actions">
              <button className="action-btn">View Details</button>
              {submission.status === 'pending' && (
                <button className="action-btn secondary">Edit</button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="profile-section">
      <motion.div
        className="profile-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="profile-header">
          <div className="profile-avatar">
            <User size={40} />
          </div>
          <div className="profile-info">
            <h3>{user?.name}</h3>
            <p>{user?.email}</p>
            <span className="user-role">{user?.role}</span>
          </div>
        </div>
        <div className="profile-stats">
          <div className="profile-stat">
            <h4>{submissions.length}</h4>
            <p>Submissions</p>
          </div>
          <div className="profile-stat">
            <h4>{submissions.filter(s => s.status === 'approved').length}</h4>
            <p>Approved</p>
          </div>
          <div className="profile-stat">
            <h4>0</h4>
            <p>Awards</p>
          </div>
        </div>
        <button className="edit-profile-btn">
          <Settings size={18} />
          Edit Profile
        </button>
      </motion.div>
    </div>
  );

  return (
    <div className="dashboard-page">
      <Navigation />

      <div className="dashboard-container">
        <motion.div
          className="dashboard-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>Welcome back, {user?.name}!</h1>
          <p>Track your submissions, discover new contests, and manage your creative journey</p>
        </motion.div>

        <div className="dashboard-tabs">
          <button
            className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <BarChart3 size={18} />
            Overview
          </button>
          <button
            className={`tab-btn ${activeTab === 'submissions' ? 'active' : ''}`}
            onClick={() => setActiveTab('submissions')}
          >
            <Film size={18} />
            Submissions
          </button>
          <button
            className={`tab-btn ${activeTab === 'contests' ? 'active' : ''}`}
            onClick={() => setActiveTab('contests')}
          >
            <Trophy size={18} />
            Contests
          </button>
          <button
            className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <User size={18} />
            Profile
          </button>
        </div>

        <motion.div
          className="dashboard-content"
          key={activeTab}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'submissions' && renderSubmissions()}
          {activeTab === 'contests' && (
            <div className="contests-section">
              <h3>Available Contests</h3>
              <p>Browse all available contests in the <Link to="/festivals">Festivals page</Link>.</p>
            </div>
          )}
          {activeTab === 'profile' && renderProfile()}
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;