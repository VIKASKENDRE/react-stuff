import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Users,
  Trophy,
  FileText,
  Settings,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  AlertCircle,
  Calendar,
  TrendingUp,
  Download,
  Filter,
  Search,
  Plus,
  Monitor,
  Shield,
  Bell,
  LogOut
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import Navigation from '../../components/Navigation';
import '../../App.css';

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  joinDate: string;
  totalSubmissions: number;
  status: 'active' | 'suspended' | 'pending';
}

interface AdminSubmission {
  id: string;
  title: string;
  filmmaker: string;
  contest: string;
  submissionDate: string;
  status: 'pending' | 'approved' | 'rejected';
  category: string;
  fileSize: string;
}

interface AdminContest {
  id: string;
  title: string;
  brand: string;
  status: 'draft' | 'active' | 'judging' | 'completed';
  startDate: string;
  endDate: string;
  totalSubmissions: number;
  prize: string;
}

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'submissions' | 'contests' | 'analytics'>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Mock admin data
  const stats = {
    totalUsers: 1247,
    activeContests: 8,
    pendingSubmissions: 23,
    totalSubmissions: 1834,
    monthlyGrowth: 12.5,
    revenue: 125000
  };

  const recentUsers: AdminUser[] = [
    {
      id: '1',
      name: 'Sarah Chen',
      email: 'sarah@example.com',
      role: 'user',
      joinDate: '2024-03-15',
      totalSubmissions: 3,
      status: 'active'
    },
    {
      id: '2',
      name: 'Marco Rodriguez',
      email: 'marco@example.com',
      role: 'user',
      joinDate: '2024-03-10',
      totalSubmissions: 5,
      status: 'active'
    },
    {
      id: '3',
      name: 'Emma Thompson',
      email: 'emma@example.com',
      role: 'user',
      joinDate: '2024-03-08',
      totalSubmissions: 2,
      status: 'pending'
    }
  ];

  const pendingSubmissions: AdminSubmission[] = [
    {
      id: '1',
      title: 'AI Revolution Documentary',
      filmmaker: 'Sarah Chen',
      contest: 'Tech Innovation Challenge',
      submissionDate: '2024-03-20',
      status: 'pending',
      category: 'Documentary',
      fileSize: '2.1 GB'
    },
    {
      id: '2',
      title: 'Urban Dreams',
      filmmaker: 'Marco Rodriguez',
      contest: 'City Life Contest',
      submissionDate: '2024-03-19',
      status: 'pending',
      category: 'Narrative',
      fileSize: '1.8 GB'
    },
    {
      id: '3',
      title: 'Ocean Guardians',
      filmmaker: 'Emma Thompson',
      contest: 'Environmental Challenge',
      submissionDate: '2024-03-18',
      status: 'approved',
      category: 'Documentary',
      fileSize: '3.2 GB'
    }
  ];

  const contests: AdminContest[] = [
    {
      id: '1',
      title: 'Spring Tech Innovation Challenge',
      brand: 'TechCorp',
      status: 'active',
      startDate: '2024-03-01',
      endDate: '2024-04-15',
      totalSubmissions: 156,
      prize: '$25,000'
    },
    {
      id: '2',
      title: 'Sustainable Future Series',
      brand: 'EcoGlobal',
      status: 'judging',
      startDate: '2024-02-01',
      endDate: '2024-03-15',
      totalSubmissions: 89,
      prize: '$15,000'
    }
  ];

  const handleLogout = () => {
    logout();
    navigate('/admin');
  };

  const handleApproveSubmission = (submissionId: string) => {
    console.log('Approving submission:', submissionId);
    // In real app, make API call to approve submission
  };

  const handleRejectSubmission = (submissionId: string) => {
    console.log('Rejecting submission:', submissionId);
    // In real app, make API call to reject submission
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <AlertCircle size={16} className="text-yellow-500" />;
      case 'approved':
        return <CheckCircle size={16} className="text-green-500" />;
      case 'rejected':
        return <XCircle size={16} className="text-red-500" />;
      case 'active':
        return <CheckCircle size={16} className="text-green-500" />;
      case 'suspended':
        return <XCircle size={16} className="text-red-500" />;
      case 'draft':
        return <Edit size={16} className="text-gray-500" />;
      case 'judging':
        return <Eye size={16} className="text-blue-500" />;
      case 'completed':
        return <Trophy size={16} className="text-purple-500" />;
      default:
        return null;
    }
  };

  const renderOverview = () => (
    <div className="admin-overview">
      <div className="admin-stats-grid">
        <motion.div
          className="admin-stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="stat-icon">
            <Users size={32} />
          </div>
          <div className="stat-content">
            <h3>{stats.totalUsers.toLocaleString()}</h3>
            <p>Total Users</p>
            <div className="stat-change positive">
              <TrendingUp size={14} />
              <span>+{stats.monthlyGrowth}% this month</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="admin-stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="stat-icon">
            <Trophy size={32} />
          </div>
          <div className="stat-content">
            <h3>{stats.activeContests}</h3>
            <p>Active Contests</p>
            <div className="stat-change">
              <span>2 ending soon</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="admin-stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="stat-icon">
            <FileText size={32} />
          </div>
          <div className="stat-content">
            <h3>{stats.totalSubmissions.toLocaleString()}</h3>
            <p>Total Submissions</p>
            <div className="stat-change alert">
              <Bell size={14} />
              <span>{stats.pendingSubmissions} pending review</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="admin-stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="stat-icon">
            <BarChart3 size={32} />
          </div>
          <div className="stat-content">
            <h3>${stats.revenue.toLocaleString()}</h3>
            <p>Platform Revenue</p>
            <div className="stat-change positive">
              <TrendingUp size={14} />
              <span>+8.3% from last month</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="admin-sections-grid">
        <motion.div
          className="admin-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3>Recent Submissions Pending Review</h3>
          <div className="pending-submissions-list">
            {pendingSubmissions.filter(s => s.status === 'pending').slice(0, 3).map((submission) => (
              <div key={submission.id} className="pending-submission-item">
                <div className="submission-info">
                  <h4>{submission.title}</h4>
                  <p>by {submission.filmmaker} • {submission.contest}</p>
                  <span className="submission-date">{new Date(submission.submissionDate).toLocaleDateString()}</span>
                </div>
                <div className="submission-actions">
                  <button
                    onClick={() => handleApproveSubmission(submission.id)}
                    className="action-btn approve"
                  >
                    <CheckCircle size={16} />
                  </button>
                  <button
                    onClick={() => handleRejectSubmission(submission.id)}
                    className="action-btn reject"
                  >
                    <XCircle size={16} />
                  </button>
                  <button className="action-btn view">
                    <Eye size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button
            className="view-all-btn"
            onClick={() => setActiveTab('submissions')}
          >
            View All Submissions
          </button>
        </motion.div>

        <motion.div
          className="admin-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h3>Recent User Registrations</h3>
          <div className="recent-users-list">
            {recentUsers.slice(0, 3).map((user) => (
              <div key={user.id} className="user-item">
                <div className="user-info">
                  <h4>{user.name}</h4>
                  <p>{user.email}</p>
                  <span className="join-date">Joined {new Date(user.joinDate).toLocaleDateString()}</span>
                </div>
                <div className="user-status">
                  {getStatusIcon(user.status)}
                  <span>{user.status}</span>
                </div>
              </div>
            ))}
          </div>
          <button
            className="view-all-btn"
            onClick={() => setActiveTab('users')}
          >
            Manage Users
          </button>
        </motion.div>

        <motion.div
          className="admin-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <h3>Active Contests</h3>
          <div className="active-contests-list">
            {contests.filter(c => c.status === 'active').map((contest) => (
              <div key={contest.id} className="contest-item">
                <div className="contest-info">
                  <h4>{contest.title}</h4>
                  <p>{contest.brand} • {contest.prize}</p>
                  <span className="contest-deadline">Ends {new Date(contest.endDate).toLocaleDateString()}</span>
                </div>
                <div className="contest-stats">
                  <span>{contest.totalSubmissions} submissions</span>
                </div>
              </div>
            ))}
          </div>
          <button
            className="view-all-btn"
            onClick={() => setActiveTab('contests')}
          >
            Manage Contests
          </button>
        </motion.div>
      </div>
    </div>
  );

  const renderSubmissions = () => (
    <div className="admin-submissions">
      <div className="section-header">
        <h3>Submission Management</h3>
        <div className="header-actions">
          <div className="search-bar">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search submissions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      <div className="submissions-table">
        <div className="table-header">
          <span>Title</span>
          <span>Filmmaker</span>
          <span>Contest</span>
          <span>Date</span>
          <span>Status</span>
          <span>Actions</span>
        </div>
        {pendingSubmissions.map((submission) => (
          <div key={submission.id} className="table-row">
            <span className="submission-title">{submission.title}</span>
            <span>{submission.filmmaker}</span>
            <span>{submission.contest}</span>
            <span>{new Date(submission.submissionDate).toLocaleDateString()}</span>
            <span className="status-cell">
              {getStatusIcon(submission.status)}
              <span className={`status-badge status-${submission.status}`}>
                {submission.status}
              </span>
            </span>
            <div className="actions-cell">
              <button className="action-btn">
                <Eye size={16} />
              </button>
              <button className="action-btn">
                <Download size={16} />
              </button>
              {submission.status === 'pending' && (
                <>
                  <button
                    onClick={() => handleApproveSubmission(submission.id)}
                    className="action-btn approve"
                  >
                    <CheckCircle size={16} />
                  </button>
                  <button
                    onClick={() => handleRejectSubmission(submission.id)}
                    className="action-btn reject"
                  >
                    <XCircle size={16} />
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderContests = () => (
    <div className="admin-contests">
      <div className="section-header">
        <h3>Contest Management</h3>
        <button className="create-btn">
          <Plus size={18} />
          Create Contest
        </button>
      </div>

      <div className="contests-grid">
        {contests.map((contest) => (
          <motion.div
            key={contest.id}
            className="contest-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="contest-header">
              <h4>{contest.title}</h4>
              <div className="contest-status">
                {getStatusIcon(contest.status)}
                <span className={`status-badge status-${contest.status}`}>
                  {contest.status}
                </span>
              </div>
            </div>
            <div className="contest-details">
              <p><strong>Brand:</strong> {contest.brand}</p>
              <p><strong>Prize:</strong> {contest.prize}</p>
              <p><strong>Period:</strong> {new Date(contest.startDate).toLocaleDateString()} - {new Date(contest.endDate).toLocaleDateString()}</p>
              <p><strong>Submissions:</strong> {contest.totalSubmissions}</p>
            </div>
            <div className="contest-actions">
              <button className="action-btn">
                <Eye size={16} />
                View
              </button>
              <button className="action-btn">
                <Edit size={16} />
                Edit
              </button>
              <button className="action-btn delete">
                <Trash2 size={16} />
                Delete
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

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
      {[...Array(25)].map((_, i) => (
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
        maxWidth: '1600px',
        margin: '0 auto',
      }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '3rem',
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '20px',
            padding: '2rem 3rem',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
          }}
        >
          <div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '60px',
                height: '60px',
                background: 'linear-gradient(135deg, #FFD700, #FFC107)',
                borderRadius: '50%',
                marginBottom: '1rem',
                boxShadow: '0 10px 30px rgba(255, 193, 7, 0.3)',
              }}
            >
              <Shield size={28} color="#000" />
            </motion.div>
            <h1 style={{
              fontSize: '2.5rem',
              fontWeight: '800',
              margin: '0 0 0.5rem 0',
              background: 'linear-gradient(90deg, #FFD700, #FFC107, #FFD700)',
              backgroundSize: '200% 200%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animation: 'shimmer 3s ease-in-out infinite',
            }}>
              Admin Dashboard
            </h1>
            <p style={{
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '1.1rem',
              margin: 0,
            }}>
              Welcome back, {user?.name}! Manage your platform operations from here.
            </p>
          </div>
          <motion.button
            onClick={handleLogout}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: '1rem 1.5rem',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '12px',
              color: 'rgba(255, 255, 255, 0.9)',
              fontSize: '1rem',
              fontWeight: '500',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'all 0.3s ease',
              backdropFilter: 'blur(10px)',
            }}
          >
            <LogOut size={18} />
            Logout
          </motion.button>
        </motion.div>

        {/* Navigation Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
            padding: '1rem',
            marginBottom: '3rem',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
          }}
        >
          <div style={{
            display: 'flex',
            gap: '0.5rem',
            flexWrap: 'wrap',
          }}>
            {[
              { id: 'overview', icon: Monitor, label: 'Overview' },
              { id: 'users', icon: Users, label: 'Users' },
              { id: 'submissions', icon: FileText, label: 'Submissions' },
              { id: 'contests', icon: Trophy, label: 'Contests' },
              { id: 'analytics', icon: BarChart3, label: 'Analytics' },
            ].map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  padding: '1rem 1.5rem',
                  background: activeTab === tab.id
                    ? 'linear-gradient(135deg, #FFD700, #FFC107)'
                    : 'rgba(255, 255, 255, 0.03)',
                  border: `1px solid ${activeTab === tab.id ? '#FFD700' : 'rgba(255, 255, 255, 0.08)'}`,
                  borderRadius: '12px',
                  color: activeTab === tab.id ? '#000' : 'rgba(255, 255, 255, 0.9)',
                  fontSize: '0.9rem',
                  fontWeight: '500',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'all 0.3s ease',
                  backdropFilter: 'blur(10px)',
                  boxShadow: activeTab === tab.id ? '0 6px 20px rgba(255, 193, 7, 0.3)' : 'none',
                }}
              >
                <tab.icon size={18} />
                {tab.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Content Area */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '20px',
            padding: '3rem',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
            minHeight: '600px',
          }}
        >
          {activeTab === 'overview' && (
            <div>
              {/* Stats Grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '2rem',
                marginBottom: '3rem',
              }}>
                {[
                  {
                    icon: Users,
                    title: 'Total Users',
                    value: stats.totalUsers.toLocaleString(),
                    change: `+${stats.monthlyGrowth}% this month`,
                    positive: true,
                  },
                  {
                    icon: Trophy,
                    title: 'Active Contests',
                    value: stats.activeContests,
                    change: '2 ending soon',
                    positive: false,
                  },
                  {
                    icon: FileText,
                    title: 'Total Submissions',
                    value: stats.totalSubmissions.toLocaleString(),
                    change: `${stats.pendingSubmissions} pending review`,
                    positive: false,
                  },
                  {
                    icon: BarChart3,
                    title: 'Platform Revenue',
                    value: `$${stats.revenue.toLocaleString()}`,
                    change: '+8.3% from last month',
                    positive: true,
                  },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      backdropFilter: 'blur(15px)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: '16px',
                      padding: '2rem',
                      textAlign: 'center',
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
                    <h3 style={{
                      fontSize: '2rem',
                      fontWeight: '700',
                      margin: '0 0 0.5rem 0',
                      color: '#FFD700',
                    }}>
                      {stat.value}
                    </h3>
                    <p style={{
                      fontSize: '1rem',
                      color: 'rgba(255, 255, 255, 0.9)',
                      margin: '0 0 1rem 0',
                      fontWeight: '500',
                    }}>
                      {stat.title}
                    </p>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      fontSize: '0.85rem',
                      color: stat.positive ? '#10b981' : 'rgba(255, 255, 255, 0.6)',
                    }}>
                      {stat.positive && <TrendingUp size={14} />}
                      {!stat.positive && <Bell size={14} />}
                      <span>{stat.change}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Quick Actions Grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                gap: '2rem',
              }}>
                {/* Pending Submissions */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    borderRadius: '16px',
                    padding: '2rem',
                  }}
                >
                  <h3 style={{
                    color: '#FFD700',
                    fontSize: '1.3rem',
                    fontWeight: '600',
                    marginBottom: '1.5rem',
                  }}>
                    Recent Submissions Pending Review
                  </h3>
                  <div style={{ marginBottom: '1.5rem' }}>
                    {pendingSubmissions.filter(s => s.status === 'pending').slice(0, 3).map((submission) => (
                      <div key={submission.id} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '1rem',
                        background: 'rgba(255, 255, 255, 0.02)',
                        borderRadius: '10px',
                        marginBottom: '0.75rem',
                        border: '1px solid rgba(255, 255, 255, 0.03)',
                      }}>
                        <div>
                          <h4 style={{
                            color: 'rgba(255, 255, 255, 0.9)',
                            fontSize: '1rem',
                            fontWeight: '500',
                            margin: '0 0 0.25rem 0',
                          }}>
                            {submission.title}
                          </h4>
                          <p style={{
                            color: 'rgba(255, 255, 255, 0.6)',
                            fontSize: '0.85rem',
                            margin: '0 0 0.25rem 0',
                          }}>
                            by {submission.filmmaker} • {submission.contest}
                          </p>
                          <span style={{
                            color: 'rgba(255, 255, 255, 0.5)',
                            fontSize: '0.8rem',
                          }}>
                            {new Date(submission.submissionDate).toLocaleDateString()}
                          </span>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleApproveSubmission(submission.id)}
                            style={{
                              padding: '0.5rem',
                              background: 'rgba(16, 185, 129, 0.2)',
                              border: '1px solid rgba(16, 185, 129, 0.3)',
                              borderRadius: '8px',
                              color: '#10b981',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              transition: 'all 0.3s ease',
                            }}
                          >
                            <CheckCircle size={16} />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleRejectSubmission(submission.id)}
                            style={{
                              padding: '0.5rem',
                              background: 'rgba(239, 68, 68, 0.2)',
                              border: '1px solid rgba(239, 68, 68, 0.3)',
                              borderRadius: '8px',
                              color: '#ef4444',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              transition: 'all 0.3s ease',
                            }}
                          >
                            <XCircle size={16} />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            style={{
                              padding: '0.5rem',
                              background: 'rgba(255, 255, 255, 0.1)',
                              border: '1px solid rgba(255, 255, 255, 0.2)',
                              borderRadius: '8px',
                              color: 'rgba(255, 255, 255, 0.8)',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              transition: 'all 0.3s ease',
                            }}
                          >
                            <Eye size={16} />
                          </motion.button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <motion.button
                    onClick={() => setActiveTab('submissions')}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      background: 'linear-gradient(135deg, #FFD700, #FFC107)',
                      border: 'none',
                      borderRadius: '10px',
                      color: '#000',
                      fontSize: '0.9rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 4px 15px rgba(255, 193, 7, 0.3)',
                    }}
                  >
                    View All Submissions
                  </motion.button>
                </motion.div>

                {/* Recent Users */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    borderRadius: '16px',
                    padding: '2rem',
                  }}
                >
                  <h3 style={{
                    color: '#FFD700',
                    fontSize: '1.3rem',
                    fontWeight: '600',
                    marginBottom: '1.5rem',
                  }}>
                    Recent User Registrations
                  </h3>
                  <div style={{ marginBottom: '1.5rem' }}>
                    {recentUsers.slice(0, 3).map((user) => (
                      <div key={user.id} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '1rem',
                        background: 'rgba(255, 255, 255, 0.02)',
                        borderRadius: '10px',
                        marginBottom: '0.75rem',
                        border: '1px solid rgba(255, 255, 255, 0.03)',
                      }}>
                        <div>
                          <h4 style={{
                            color: 'rgba(255, 255, 255, 0.9)',
                            fontSize: '1rem',
                            fontWeight: '500',
                            margin: '0 0 0.25rem 0',
                          }}>
                            {user.name}
                          </h4>
                          <p style={{
                            color: 'rgba(255, 255, 255, 0.6)',
                            fontSize: '0.85rem',
                            margin: '0 0 0.25rem 0',
                          }}>
                            {user.email}
                          </p>
                          <span style={{
                            color: 'rgba(255, 255, 255, 0.5)',
                            fontSize: '0.8rem',
                          }}>
                            Joined {new Date(user.joinDate).toLocaleDateString()}
                          </span>
                        </div>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          padding: '0.5rem 1rem',
                          background: user.status === 'active' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 193, 7, 0.2)',
                          border: `1px solid ${user.status === 'active' ? 'rgba(16, 185, 129, 0.3)' : 'rgba(255, 193, 7, 0.3)'}`,
                          borderRadius: '20px',
                          color: user.status === 'active' ? '#10b981' : '#FFD700',
                          fontSize: '0.8rem',
                          fontWeight: '500',
                        }}>
                          {getStatusIcon(user.status)}
                          <span>{user.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <motion.button
                    onClick={() => setActiveTab('users')}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '10px',
                      color: 'rgba(255, 255, 255, 0.9)',
                      fontSize: '0.9rem',
                      fontWeight: '500',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      backdropFilter: 'blur(10px)',
                    }}
                  >
                    Manage Users
                  </motion.button>
                </motion.div>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '80px',
                height: '80px',
                background: 'linear-gradient(135deg, #FFD700, #FFC107)',
                borderRadius: '50%',
                marginBottom: '2rem',
                boxShadow: '0 10px 30px rgba(255, 193, 7, 0.3)',
              }}>
                <Users size={36} color="#000" />
              </div>
              <h3 style={{
                color: '#FFD700',
                fontSize: '2rem',
                fontWeight: '600',
                marginBottom: '1rem',
              }}>
                User Management
              </h3>
              <p style={{
                color: 'rgba(255, 255, 255, 0.8)',
                fontSize: '1.1rem',
                maxWidth: '500px',
                margin: '0 auto',
              }}>
                Comprehensive user management tools will be available here.
              </p>
            </div>
          )}

          {activeTab === 'submissions' && renderSubmissions()}
          {activeTab === 'contests' && renderContests()}

          {activeTab === 'analytics' && (
            <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '80px',
                height: '80px',
                background: 'linear-gradient(135deg, #FFD700, #FFC107)',
                borderRadius: '50%',
                marginBottom: '2rem',
                boxShadow: '0 10px 30px rgba(255, 193, 7, 0.3)',
              }}>
                <BarChart3 size={36} color="#000" />
              </div>
              <h3 style={{
                color: '#FFD700',
                fontSize: '2rem',
                fontWeight: '600',
                marginBottom: '1rem',
              }}>
                Platform Analytics
              </h3>
              <p style={{
                color: 'rgba(255, 255, 255, 0.8)',
                fontSize: '1.1rem',
                maxWidth: '500px',
                margin: '0 auto',
              }}>
                Detailed analytics and reporting dashboard coming soon.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;