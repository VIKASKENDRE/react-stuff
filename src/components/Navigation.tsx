import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Menu, X, Film, Users, Trophy, Info, Mail, User, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false); // Start hidden
  const [lastScrollY, setLastScrollY] = useState(0);
  const { user, logout, isAuthenticated } = useAuth();

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Hide nav when scrolling down, show when scrolling up
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    const handleMouseMove = (e: MouseEvent) => {
      // Show nav when mouse is near the top of the screen (within 100px)
      if (e.clientY <= 100) {
        setIsVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [lastScrollY]);

  const menuItems = [
    { icon: Film, label: 'Festivals', href: '/festivals' },
    { icon: Users, label: 'How It Works', href: '/how-it-works' },
    { icon: Trophy, label: 'Results', href: '/results' },
    { icon: Info, label: 'About', href: '/about' },
    { icon: Mail, label: 'Contact', href: '/contact' },
  ];

  return (
    <motion.nav
      className="navigation"
      initial={{ y: 0 }}
      animate={{
        y: isVisible ? 0 : -100,
        opacity: isVisible ? 1 : 0
      }}
      transition={{
        duration: 0.3,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
    >
      <div className="nav-brand">
        <Link to="/">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            Aha Movement
          </motion.h2>
        </Link>
      </div>

      <div className="nav-actions">
        {isAuthenticated ? (
          <div className="user-menu">
            <Link to="/dashboard">
              <motion.button
                className="user-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <User size={18} />
                <span>{user?.name}</span>
              </motion.button>
            </Link>
          </div>
        ) : (
          <Link to="/login">
            <motion.button
              className="login-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Login / Sign Up
            </motion.button>
          </Link>
        )}

        <motion.button
          className="menu-toggle"
          onClick={toggleMenu}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          style={{
            background: 'rgba(255, 255, 255, 0.06)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
            padding: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            transition: 'all 0.3s ease',
          }}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </motion.button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="nav-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            style={{
              background: 'rgba(255, 255, 255, 0.04)',
              backdropFilter: 'blur(15px)',
              WebkitBackdropFilter: 'blur(15px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '16px',
              boxShadow: '0 8px 30px rgba(0, 0, 0, 0.15)',
              marginTop: '8px',
            }}
          >
            {menuItems.map((item, index) => (
              <Link
                key={item.label}
                to={item.href}
                className="nav-item"
                onClick={() => setIsOpen(false)}
              >
                <motion.div
                  className="nav-item-content"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                  whileHover={{
                    background: 'rgba(255, 255, 255, 0.08)',
                    scale: 1.02,
                  }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '12px',
                    padding: '12px 16px',
                    margin: '4px 8px',
                    transition: 'all 0.3s ease',
                    color: '#2d3748',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                  }}
                >
                  <item.icon size={20} />
                  <span>{item.label}</span>
                </motion.div>
              </Link>
            ))}

            {isAuthenticated && (
              <>
                <Link
                  to="/dashboard"
                  className="nav-item"
                  onClick={() => setIsOpen(false)}
                >
                  <motion.div
                    className="nav-item-content"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: menuItems.length * 0.1, duration: 0.3 }}
                    whileHover={{
                      background: 'rgba(255, 255, 255, 0.08)',
                      scale: 1.02,
                    }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      backdropFilter: 'blur(8px)',
                      WebkitBackdropFilter: 'blur(8px)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: '12px',
                      padding: '12px 16px',
                      margin: '4px 8px',
                      transition: 'all 0.3s ease',
                      color: '#2d3748',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                    }}
                  >
                    <User size={20} />
                    <span>Dashboard</span>
                  </motion.div>
                </Link>

                <button
                  onClick={handleLogout}
                  className="nav-item logout-item"
                  style={{
                    background: 'none',
                    border: 'none',
                    width: '100%',
                    cursor: 'pointer',
                  }}
                >
                  <motion.div
                    className="nav-item-content"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: (menuItems.length + 1) * 0.1, duration: 0.3 }}
                    whileHover={{
                      background: 'rgba(255, 255, 255, 0.08)',
                      scale: 1.02,
                    }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      backdropFilter: 'blur(8px)',
                      WebkitBackdropFilter: 'blur(8px)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: '12px',
                      padding: '12px 16px',
                      margin: '4px 8px',
                      transition: 'all 0.3s ease',
                      color: '#2d3748',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                    }}
                  >
                    <LogOut size={20} />
                    <span>Logout</span>
                  </motion.div>
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navigation;