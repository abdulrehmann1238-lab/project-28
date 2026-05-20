import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, BookOpen, GraduationCap, Users, Minimize2, Maximize2, Radio, Sparkles, Clock } from 'lucide-react';

export default function MobileDeviceFrame({ 
  children, 
  activeRole, 
  onRoleChange, 
  isFullMobile, 
  setIsFullMobile,
  islandNotification
}) {
  const [currentTime, setCurrentTime] = useState('09:41');
  const [islandExpanded, setIslandExpanded] = useState(false);

  useEffect(() => {
    // Keep dynamic island time accurate
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      let minutes = now.getMinutes();
      hours = hours < 10 ? '0' + hours : hours;
      minutes = minutes < 10 ? '0' + minutes : minutes;
      setCurrentTime(`${hours}:${minutes}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  // Automatically trigger dynamic island expansion when a notification arrives
  useEffect(() => {
    if (islandNotification) {
      setIslandExpanded(true);
      const timer = setTimeout(() => {
        setIslandExpanded(false);
      }, 5000); // Collapse back after 5 seconds
      return () => clearTimeout(timer);
    }
  }, [islandNotification]);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '24px',
      position: 'relative',
      zIndex: 10
    }}>
      {/* Floating Bezel and Phone Screen */}
      <div className="phone-frame-wrapper" style={{
        transform: isFullMobile ? 'scale(0.95)' : 'scale(1)',
        transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
      }}>
        <div className="phone-screen">
          
          {/* Dynamic Island Overlay */}
          <motion.div
            className={`phone-dynamic-island ${islandExpanded ? 'expanded' : ''}`}
            onClick={() => setIslandExpanded(!islandExpanded)}
            animate={{
              width: islandExpanded ? 260 : 110,
              height: islandExpanded ? 44 : 28,
              borderRadius: islandExpanded ? 22 : 14
            }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            style={{ cursor: 'pointer' }}
          >
            <AnimatePresence mode="wait">
              {islandExpanded ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    padding: '0 8px',
                    color: '#FAF9F6'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {islandNotification?.type === 'ai' ? (
                      <Sparkles size={14} color="#C76E4B" style={{ animation: 'pulse 1.5s infinite' }} />
                    ) : islandNotification?.type === 'timer' ? (
                      <Clock size={14} color="#2E5E77" />
                    ) : (
                      <Radio size={14} color="#4E6E5D" style={{ animation: 'ping 1s infinite' }} />
                    )}
                    <span style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '-0.01em' }}>
                      {islandNotification?.message || "Lumora Smart Insights"}
                    </span>
                  </div>
                  <span style={{ fontSize: '9px', opacity: 0.6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Now
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.25 }}
                  exit={{ opacity: 0 }}
                  style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: '#2E5E77' }} />
                  <div style={{ width: '12px', height: '3px', borderRadius: '1.5px', backgroundColor: '#333' }} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Phone Status Bar */}
          <div className="phone-status-bar">
            <span>{currentTime}</span>
            <div className="phone-status-bar-icons">
              {/* Cellular network bars */}
              <svg width="17" height="11" viewBox="0 0 17 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="0" y="8" width="2" height="3" rx="0.5" fill="currentColor" />
                <rect x="4" y="6" width="2" height="5" rx="0.5" fill="currentColor" />
                <rect x="8" y="4" width="2" height="7" rx="0.5" fill="currentColor" />
                <rect x="12" y="1" width="2" height="10" rx="0.5" fill="currentColor" />
              </svg>
              {/* Wifi indicator */}
              <svg width="15" height="11" viewBox="0 0 15 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.5 11C8.32843 11 9 10.3284 9 9.5C9 8.67157 8.32843 8 7.5 8C6.67157 8 6 8.67157 6 9.5C6 10.3284 6.67157 11 7.5 11Z" fill="currentColor" />
                <path d="M11.5 5.5C9.29086 3.29086 5.70914 3.29086 3.5 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M14.5 2.5C10.634  -1.36599 4.36599 -1.36599 0.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              {/* Battery */}
              <svg width="22" height="11" viewBox="0 0 22 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="0.5" y="0.5" width="18" height="10" rx="2.5" stroke="currentColor" strokeOpacity="0.8" />
                <rect x="2.5" y="2.5" width="14" height="6" rx="1.2" fill="currentColor" />
                <path d="M20 3.5V7.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* Child View Screen Area */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            paddingBottom: '24px' // Bottom padding to let home indicator clear
          }} className="no-scrollbar">
            {children}
          </div>

          {/* Home indicator bar at bottom */}
          <div className="phone-home-indicator" />
        </div>
      </div>

      {/* Luxury Float Controls: Role Selector + Immersive Mode Switch */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        background: 'rgba(255, 255, 255, 0.75)',
        border: '1px solid rgba(107, 100, 94, 0.08)',
        backdropFilter: 'blur(20px)',
        padding: '6px 8px',
        borderRadius: '30px',
        boxShadow: 'var(--shadow-md)',
        maxWidth: '100%'
      }}>
        {/* Student Option */}
        <button 
          onClick={() => onRoleChange('student')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 14px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: 500,
            color: activeRole === 'student' ? '#FAF9F6' : 'var(--text-secondary)',
            backgroundColor: activeRole === 'student' ? 'var(--accent-blue)' : 'transparent',
          }}
        >
          <GraduationCap size={14} />
          <span>Student</span>
        </button>

        {/* Teacher Option */}
        <button 
          onClick={() => onRoleChange('teacher')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 14px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: 500,
            color: activeRole === 'teacher' ? '#FAF9F6' : 'var(--text-secondary)',
            backgroundColor: activeRole === 'teacher' ? 'var(--accent-green)' : 'transparent',
          }}
        >
          <BookOpen size={14} />
          <span>Teacher</span>
        </button>

        {/* Admin Option */}
        <button 
          onClick={() => onRoleChange('admin')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 14px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: 500,
            color: activeRole === 'admin' ? '#FAF9F6' : 'var(--text-secondary)',
            backgroundColor: activeRole === 'admin' ? 'var(--text-primary)' : 'transparent',
          }}
        >
          <Shield size={14} />
          <span>Admin</span>
        </button>

        {/* Parent Option ("Coming Soon" Preview) */}
        <button 
          onClick={() => onRoleChange('parent')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 14px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: 500,
            color: activeRole === 'parent' ? '#FAF9F6' : 'var(--text-secondary)',
            backgroundColor: activeRole === 'parent' ? 'var(--accent-orange)' : 'transparent',
          }}
        >
          <Users size={14} />
          <span>Parent</span>
        </button>

        <div style={{ width: '1px', height: '18px', backgroundColor: 'rgba(107,100,94,0.15)', margin: '0 4px' }} />

        {/* Full Screen Immersive Toggle */}
        <button 
          onClick={() => setIsFullMobile(!isFullMobile)}
          title={isFullMobile ? "Show Web Frame Showcase" : "Fullscreen Native Simulation"}
          style={{
            padding: '8px',
            borderRadius: '50%',
            color: 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'transparent'
          }}
        >
          {isFullMobile ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
        </button>
      </div>
    </div>
  );
}
