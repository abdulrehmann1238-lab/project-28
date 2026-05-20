import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CinematicLoader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState(0); // 0: Dark ambient, 1: Logo draw, 2: Tagline stagger, 3: Completed

  useEffect(() => {
    // Stage triggers
    const stage1Timer = setTimeout(() => setStage(1), 800);
    const stage2Timer = setTimeout(() => setStage(2), 2400);

    // Progress counter with variable acceleration for realistic organic feel
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setStage(3);
          // Complete slightly after progress hits 100 for visual satisfaction
          setTimeout(() => {
            onComplete();
          }, 800);
          return 100;
        }
        
        // Dynamic speed curves: slow start, fast acceleration, slow settling
        const step = prev < 30 ? 1 : prev < 70 ? 4 : prev < 90 ? 2 : 0.8;
        return Math.min(prev + step, 100);
      });
    }, 40);

    return () => {
      clearTimeout(stage1Timer);
      clearTimeout(stage2Timer);
      clearInterval(interval);
    };
  }, [onComplete]);

  // Framer Motion Variants
  const containerVariants = {
    exit: {
      clipPath: 'circle(0% at 50% 50%)',
      opacity: 0,
      transition: {
        duration: 1.2,
        ease: [0.76, 0, 0.24, 1] // Custom luxury cubic-bezier (authentic Apple transition)
      }
    }
  };

  const letterVariants = {
    hidden: { y: 20, opacity: 0, filter: 'blur(10px)' },
    visible: { 
      y: 0, 
      opacity: 1, 
      filter: 'blur(0px)',
      transition: {
        type: 'spring',
        stiffness: 70,
        damping: 15
      }
    }
  };

  const tagVariants = {
    hidden: { opacity: 0, y: 10, filter: 'blur(5px)' },
    visible: { 
      opacity: 0.85, 
      y: 0, 
      filter: 'blur(0px)',
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <motion.div
      className="cinematic-loader-container"
      variants={containerVariants}
      initial="initial"
      exit="exit"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: '#11100E', // Cinematic deep dark bronze-gray
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 99999,
        overflow: 'hidden',
        fontFamily: "'Plus Jakarta Sans', sans-serif"
      }}
    >
      {/* Soft Cinematic Background Orbs */}
      <div 
        style={{
          position: 'absolute',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(46, 94, 119, 0.08) 0%, rgba(0,0,0,0) 70%)',
          top: '-10%',
          right: '10%',
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }}
      />
      <div 
        style={{
          position: 'absolute',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(199, 110, 75, 0.06) 0%, rgba(0,0,0,0) 70%)',
          bottom: '-10%',
          left: '5%',
          filter: 'blur(80px)',
          pointerEvents: 'none'
        }}
      />

      {/* Main Branding Section */}
      <div style={{ textAlign: 'center', zIndex: 10 }}>
        {/* Animated Brand Logo Icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: '32px', display: 'flex', justifyContent: 'center' }}
        >
          <svg width="48" height="48" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <motion.path
              d="M50 15 L80 35 L80 65 L50 85 L20 65 L20 35 Z"
              stroke="#FAF9F6"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.15 }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
            <motion.path
              d="M50 15 L50 85"
              stroke="#FAF9F6"
              strokeWidth="2"
              strokeDasharray="4 4"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.2 }}
              transition={{ duration: 1.5, delay: 0.5 }}
            />
            {/* Elegant Inner Lumora L */}
            <motion.path
              d="M38 40 L50 32 L62 40 L62 60 L50 68 L38 60 Z"
              fill="none"
              stroke="#C76E4B" /* Premium rust gold */
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, scale: 0.9, opacity: 0 }}
              animate={{ pathLength: 1, scale: 1, opacity: 1 }}
              transition={{ duration: 1.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            />
          </svg>
        </motion.div>

        {/* Serif Logo Header */}
        <div style={{ overflow: 'hidden', display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '16px' }}>
          {stage >= 1 && "LUMORA".split("").map((letter, idx) => (
            <motion.span
              key={idx}
              variants={letterVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: idx * 0.15 }}
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: '28px',
                fontWeight: 500,
                letterSpacing: '0.25em',
                color: '#FAF9F6',
                display: 'inline-block'
              }}
            >
              {letter}
            </motion.span>
          ))}
        </div>

        {/* Tagline */}
        <div style={{ height: '24px', marginBottom: '48px' }}>
          <AnimatePresence>
            {stage >= 2 && (
              <motion.p
                variants={tagVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0 }}
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontStyle: 'italic',
                  fontSize: '15px',
                  color: '#A69E96',
                  letterSpacing: '0.05em'
                }}
              >
                Ignite understanding. Elevate potential.
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Premium Gold/Sand Progress Bar */}
        <div 
          style={{
            width: '260px',
            height: '2px',
            backgroundColor: 'rgba(250, 249, 246, 0.08)',
            borderRadius: '2px',
            margin: '0 auto',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <motion.div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              height: '100%',
              backgroundColor: '#C76E4B', /* Premium warm gold color */
              boxShadow: '0 0 10px rgba(199, 110, 75, 0.4)',
              width: `${progress}%`
            }}
            transition={{ ease: 'easeOut' }}
          />
        </div>

        {/* Loading Percentage indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          style={{
            marginTop: '12px',
            fontSize: '11px',
            letterSpacing: '0.1em',
            color: '#FAF9F6',
            fontWeight: 500
          }}
        >
          {Math.round(progress)}%
        </motion.div>
      </div>

      {/* Skip Intro button for faster development / active review */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        whileHover={{ opacity: 0.8, color: '#FAF9F6' }}
        onClick={onComplete}
        style={{
          position: 'absolute',
          bottom: '40px',
          color: '#A69E96',
          fontSize: '11px',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          border: '1px solid rgba(250, 249, 246, 0.1)',
          padding: '8px 16px',
          borderRadius: '20px',
          backgroundColor: 'transparent',
          zIndex: 100
        }}
      >
        Skip Intro
      </motion.button>
    </motion.div>
  );
}
