import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, AlertTriangle, Check, DollarSign, Activity, 
  Send, Users, Radio, CheckCircle, RefreshCw, XCircle, ChevronRight
} from 'lucide-react';

export default function AdminPortal({ setNotification }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [broadcastMessage, setBroadcastMessage] = useState('');
  
  // Pending Applicants State
  const [applicants, setApplicants] = useState([
    { id: 1, name: "Dr. Clara Oswald", specialty: "Editorial Layout & Typography", background: "Stanford Design Lab", status: "Pending" },
    { id: 2, name: "Prof. Arthur Pendragon", specialty: "Classical Architecture History", background: "Oxford Humanities", status: "Pending" }
  ]);

  const triggerNotification = (message, type = 'general') => {
    setNotification({ message, type });
  };

  const handleApprove = (id, name) => {
    setApplicants(prev => prev.filter(app => app.id !== id));
    triggerNotification(`Approved faculty member: ${name}`, 'general');
  };

  const handleBroadcast = (e) => {
    e.preventDefault();
    if (!broadcastMessage.trim()) return;
    // Broadcast message goes straight to phone Dynamic Island!
    triggerNotification(`Broadcast: ${broadcastMessage}`, 'broadcast');
    setBroadcastMessage('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Scrollable Main Area */}
      <div style={{ flex: 1, padding: '16px 20px' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <span style={{ fontSize: '10px', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '0.05em' }}>
              ROOT CONTROL
            </span>
            <h2 className="serif-title" style={{ fontSize: '24px', color: 'var(--text-primary)', marginTop: '2px' }}>
              Command Center
            </h2>
          </div>
          <div style={{ width: '38px', height: '38px', borderRadius: '50%', backgroundColor: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)' }}>
            <ShieldCheck size={18} color="var(--text-primary)" />
          </div>
        </div>

        {/* TAB 1: OVERVIEW & SYSTEM HEALTH */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* KPI Cards Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
              <div className="luxury-card" style={{ padding: '14px', borderRadius: '16px' }}>
                <span style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>Platform MRR</span>
                <h3 style={{ fontSize: '20px', fontWeight: 700, marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  $24.8K
                  <span style={{ fontSize: '9px', color: 'var(--accent-blue)', fontWeight: 500 }}>+14%</span>
                </h3>
              </div>
              
              <div className="luxury-card" style={{ padding: '14px', borderRadius: '16px' }}>
                <span style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>Server Latency</span>
                <h3 style={{ fontSize: '20px', fontWeight: 700, marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  14ms
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-green)', display: 'inline-block', animation: 'pulse 1.5s infinite' }} />
                </h3>
              </div>
            </div>

            {/* Concentric SVG Rings for subscription breakdown */}
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '12px' }}>
                Subscription Segments
              </h3>
              
              <div className="luxury-card" style={{ padding: '16px', borderRadius: '18px', display: 'flex', gap: '20px', alignItems: 'center' }}>
                <div style={{ position: 'relative', width: '100px', height: '100px' }}>
                  <svg width="100" height="100" viewBox="0 0 100 100">
                    {/* Ring 1: Premium (Blue) */}
                    <circle cx="50" cy="50" r="40" fill="none" stroke="var(--bg-secondary)" strokeWidth="4" />
                    <motion.circle 
                      cx="50" 
                      cy="50" 
                      r="40" 
                      fill="none" 
                      stroke="var(--accent-blue)" 
                      strokeWidth="4" 
                      strokeLinecap="round"
                      strokeDasharray="251"
                      animate={{ strokeDashoffset: 251 - (251 * 0.70) }}
                      transform="rotate(-90 50 50)"
                    />

                    {/* Ring 2: Team (Orange) */}
                    <circle cx="50" cy="50" r="30" fill="none" stroke="var(--bg-secondary)" strokeWidth="4" />
                    <motion.circle 
                      cx="50" 
                      cy="50" 
                      r="30" 
                      fill="none" 
                      stroke="var(--accent-orange)" 
                      strokeWidth="4" 
                      strokeLinecap="round"
                      strokeDasharray="188"
                      animate={{ strokeDashoffset: 188 - (188 * 0.20) }}
                      transform="rotate(-90 50 50)"
                    />
                  </svg>
                  
                  <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '12px', fontWeight: 700 }}>
                    70%
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1, fontSize: '11px' }}>
                  <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent-blue)' }} />
                      <span>Premium Scholar (70%)</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent-orange)' }} />
                      <span>Enterprise Team (20%)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Platform Status Pulse Indicators */}
            <div style={{ marginBottom: '16px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '10px' }}>
                System Telemetry
              </h3>
              
              <div className="luxury-card" style={{ padding: '14px 16px', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {[
                  { name: "Web Application Edge Servers", status: "Operational", color: "var(--accent-green)" },
                  { name: "AI Core Scholar Agent", status: "Active Load-Balanced", color: "var(--accent-green)" },
                  { name: "PostgreSQL Production DB", status: "Syncing (Primary)", color: "var(--accent-green)" }
                ].map((sys, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>{sys.name}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600, color: sys.color }}>
                      <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: sys.color, animation: 'ping 1.5s infinite' }} />
                      {sys.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: FACULTY APPLICATIONS QUEUE */}
        {activeTab === 'approvals' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div style={{ marginBottom: '16px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)' }}>
                Faculty Applications ({applicants.length})
              </h3>
              <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                Review pending credentials for course publication approvals.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {applicants.length > 0 ? (
                applicants.map((app) => (
                  <div 
                    key={app.id}
                    className="luxury-card"
                    style={{ padding: '16px', borderRadius: '18px' }}
                  >
                    <h4 style={{ fontSize: '13px', fontWeight: 700 }}>{app.name}</h4>
                    <p style={{ fontSize: '11px', color: 'var(--text-primary)', marginTop: '2px' }}>{app.specialty}</p>
                    <p style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>Background: {app.background}</p>
                    
                    <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                      <button
                        onClick={() => handleApprove(app.id, app.name)}
                        style={{
                          flex: 1,
                          padding: '6px 12px',
                          borderRadius: '8px',
                          backgroundColor: 'var(--accent-green-light)',
                          color: 'var(--accent-green)',
                          fontSize: '10px',
                          fontWeight: 600,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '4px'
                        }}
                      >
                        <Check size={12} /> Approve Access
                      </button>
                      <button
                        onClick={() => {
                          setApplicants(prev => prev.filter(a => a.id !== app.id));
                          triggerNotification(`Denied and archived: ${app.name}`, 'general');
                        }}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '8px',
                          backgroundColor: 'var(--accent-orange-light)',
                          color: 'var(--accent-orange)',
                          fontSize: '10px',
                          fontWeight: 600
                        }}
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-tertiary)' }}>
                  <CheckCircle size={32} style={{ margin: '0 auto 8px auto', opacity: 0.3 }} />
                  <p style={{ fontSize: '12px' }}>Applicant queue cleared.</p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* TAB 3: SYSTEM NOTIFICATIONS INJECTOR */}
        {activeTab === 'broadcast' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div style={{ marginBottom: '16px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)' }}>
                System Broadcaster
              </h3>
              <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                Deploy global alerts straight into all active users' simulated Dynamic Island components.
              </p>
            </div>

            <form onSubmit={handleBroadcast} className="luxury-card" style={{ padding: '16px', borderRadius: '18px' }}>
              <div style={{ marginBottom: '14px' }}>
                <label style={{ fontSize: '10px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Broadcast Message</label>
                <textarea 
                  value={broadcastMessage}
                  onChange={(e) => setBroadcastMessage(e.target.value)}
                  placeholder="e.g. AI engine main server upgrades starting in 15m..."
                  style={{
                    width: '100%',
                    height: '80px',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    border: '1px solid var(--border-color)',
                    outline: 'none',
                    fontSize: '11px',
                    fontFamily: 'var(--font-sans)',
                    resize: 'none'
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={!broadcastMessage.trim()}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '20px',
                  backgroundColor: broadcastMessage.trim() ? 'var(--text-primary)' : 'var(--bg-tertiary)',
                  color: 'white',
                  fontSize: '11px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
              >
                <Radio size={12} style={{ animation: 'ping 1s infinite' }} />
                Deploy Broadcast Signal
              </button>
            </form>
          </motion.div>
        )}

      </div>

      {/* ADMIN BOTTOM NAVIGATION BAR */}
      <div className="glass-overlay" style={{
        position: 'sticky',
        bottom: 0,
        width: '100%',
        height: '64px',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        padding: '0 10px',
        zIndex: 50
      }}>
        {[
          { key: 'overview', icon: Activity, label: 'Telemetry' },
          { key: 'approvals', icon: Check, label: 'Faculty' },
          { key: 'broadcast', icon: Radio, label: 'Broadcaster' }
        ].map((tab) => {
          const isActive = activeTab === tab.key;
          const Icon = tab.icon;
          return (
            <button
              key={tab.key}
              onClick={() => {
                setActiveTab(tab.key);
                triggerNotification(`Switched admin portal to ${tab.label}`, 'general');
              }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                color: isActive ? 'var(--text-primary)' : 'var(--text-tertiary)',
                position: 'relative'
              }}
            >
              <Icon size={18} style={{ strokeWidth: isActive ? 2.5 : 2 }} />
              <span style={{ fontSize: '9px', fontWeight: isActive ? 700 : 500 }}>
                {tab.label}
              </span>
              
              {isActive && (
                <motion.div
                  layoutId="activeAdminIndicator"
                  style={{
                    position: 'absolute',
                    top: '-6px',
                    width: '16px',
                    height: '2.5px',
                    backgroundColor: 'var(--text-primary)',
                    borderRadius: '2px'
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
