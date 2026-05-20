import React from 'react';
import { motion } from 'framer-motion';
import { Users, Mail, Bell, MessageSquare, Compass, Key, Lock } from 'lucide-react';

export default function ParentPortal({ setNotification }) {
  const triggerNotification = (message, type = 'general') => {
    setNotification({ message, type });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '16px 20px', justifyContent: 'center', alignItems: 'center', minHeight: '380px' }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{ textAlign: 'center', width: '100%' }}
      >
        {/* Core illustration */}
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          backgroundColor: 'var(--accent-orange-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 16px auto',
          border: '1.5px solid rgba(199, 110, 75, 0.15)',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <Users size={28} color="var(--accent-orange)" />
        </div>

        <span style={{
          fontSize: '9px',
          background: 'var(--accent-orange-light)',
          color: 'var(--accent-orange)',
          padding: '4px 12px',
          borderRadius: '12px',
          fontWeight: 700,
          letterSpacing: '0.08em',
          textTransform: 'uppercase'
        }}>
          Coming Q3 2026
        </span>

        <h2 className="serif-title" style={{ fontSize: '22px', color: 'var(--text-primary)', marginTop: '14px', marginBottom: '8px' }}>
          Lumora Family Portal
        </h2>
        
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', maxW: '280px', margin: '0 auto 24px auto', lineHeight: '1.5' }}>
          A secure workspace designed for parents to track child academic consistency, communicate directly with approved faculty, and receive weekly automated insights.
        </p>

        {/* Feature roadmap preview items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%', marginBottom: '24px' }}>
          {[
            { title: "Real-time Footprint Logs", desc: "Monitor daily lesson durations & focus streaks.", icon: Compass },
            { title: "Encrypted Faculty Hotline", desc: "1-click direct parent-teacher communications.", icon: MessageSquare },
            { title: "Weekly Alabaster Digests", desc: "Get rich, structural email performance audits.", icon: Mail }
          ].map((item, idx) => (
            <div 
              key={idx}
              className="luxury-card"
              style={{
                display: 'flex',
                gap: '12px',
                padding: '12px 14px',
                borderRadius: '14px',
                textAlign: 'left',
                opacity: 0.8,
                background: 'rgba(255, 255, 255, 0.5)'
              }}
            >
              <item.icon size={16} color="var(--text-tertiary)" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <h4 style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)' }}>{item.title}</h4>
                <p style={{ fontSize: '10px', color: 'var(--text-secondary)', marginTop: '2px' }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Priority access lock */}
        <button
          onClick={() => {
            triggerNotification('Priority family list slot reserved!', 'general');
          }}
          style={{
            width: '100%',
            padding: '12px',
            borderRadius: '24px',
            backgroundColor: 'var(--text-primary)',
            color: 'white',
            fontWeight: 600,
            fontSize: '11px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          <Lock size={12} /> Join Priority Waitlist
        </button>
      </motion.div>
    </div>
  );
}
