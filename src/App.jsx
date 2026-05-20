import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import CinematicLoader from './components/CinematicLoader';
import MobileDeviceFrame from './components/MobileDeviceFrame';
import LandingPage from './components/LandingPage';
import AuthScreen from './components/AuthScreen';
import StudentPortal from './components/StudentPortal';
import TeacherPortal from './components/TeacherPortal';
import AdminPortal from './components/AdminPortal';
import ParentPortal from './components/ParentPortal';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeRole, setActiveRole] = useState('student');
  const [isFullMobile, setIsFullMobile] = useState(false);
  
  // Dynamic Island Notification hook state
  const [islandNotification, setIslandNotification] = useState(null);

  // Helper to trigger simulated Dynamic Island expansions
  const triggerIslandNotification = (notification) => {
    setIslandNotification(notification);
    // Auto reset notification key to allow repeat triggers
    setTimeout(() => {
      setIslandNotification(null);
    }, 5100);
  };

  // Adjust views on viewport sizes: small screens auto-enter immersive standalone mobile mode
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 850) {
        setIsFullMobile(true);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Determine what screen to render inside the phone mockup screen viewport
  const renderPhoneScreen = () => {
    if (!isAuthenticated) {
      return (
        <AuthScreen 
          onAuthComplete={() => {
            setIsAuthenticated(true);
            triggerIslandNotification({ message: "Julian verified. Access granted.", type: "general" });
          }} 
        />
      );
    }

    switch (activeRole) {
      case 'student':
        return <StudentPortal setNotification={triggerIslandNotification} />;
      case 'teacher':
        return <TeacherPortal setNotification={triggerIslandNotification} />;
      case 'admin':
        return <AdminPortal setNotification={triggerIslandNotification} />;
      case 'parent':
        return <ParentPortal setNotification={triggerIslandNotification} />;
      default:
        return <StudentPortal setNotification={triggerIslandNotification} />;
    }
  };

  const phoneFrameComponent = (
    <MobileDeviceFrame
      activeRole={activeRole}
      onRoleChange={(role) => {
        setActiveRole(role);
        triggerIslandNotification({ 
          message: `Switched: ${role.charAt(0).toUpperCase() + role.slice(1)} Mode`, 
          type: role === 'admin' ? 'sys' : role === 'student' ? 'timer' : 'ai' 
        });
      }}
      isFullMobile={isFullMobile}
      setIsFullMobile={setIsFullMobile}
      islandNotification={islandNotification}
    >
      {renderPhoneScreen()}
    </MobileDeviceFrame>
  );

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <CinematicLoader key="loader" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          style={{ width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}
        >
          <AnimatePresence mode="wait">
            {isFullMobile ? (
              /* STANDALONE IMMERSIVE MOBILE PWA PREVIEW MODE */
              <motion.div
                key="immersive"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  width: '100vw',
                  height: '100vh',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  backgroundColor: 'var(--bg-secondary)',
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  zIndex: 9999
                }}
              >
                {/* Floating button to exit immersive and return to desktop marketing showcase */}
                <button
                  onClick={() => setIsFullMobile(false)}
                  style={{
                    position: 'absolute',
                    top: '20px',
                    left: '20px',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                    border: '1px solid var(--border-color)',
                    fontSize: '11px',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    boxShadow: 'var(--shadow-sm)',
                    zIndex: 10000
                  }}
                  className="interactive"
                >
                  ← Exit Immersive
                </button>
                {phoneFrameComponent}
              </motion.div>
            ) : (
              /* DESKTOP SPLIT marketing LANDING PAGE WITH MOCKUP EMBED */
              <motion.div
                key="landing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{ width: '100%' }}
              >
                <LandingPage 
                  phoneFrame={phoneFrameComponent} 
                  onEnterImmersive={() => setIsFullMobile(true)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </>
  );
}

export default App;
