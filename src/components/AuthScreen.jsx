import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, ShieldCheck, Mail, Lock, Phone, Fingerprint } from 'lucide-react';

export default function AuthScreen({ onAuthComplete }) {
  const [authMode, setAuthMode] = useState('onboarding'); // onboarding, login, register, otp, forgot
  const [onboardSlide, setOnboardSlide] = useState(0);
  const [emailVal, setEmailVal] = useState('julian@lumora.edu');
  const [otpCode, setOtpCode] = useState(['1', '2', '3', '4']);

  const onboardingSlides = [
    {
      title: "Quiet luxury in human instruction.",
      desc: "Designed to reflect absolute architectural precision and organic comfort, completely isolated from modern digital clutter.",
      badge: "Aura Aesthetics"
    },
    {
      title: "60fps zero latency response.",
      desc: "No re-renders. No frame drops. Enjoy Spring physics and customized layouts running perfectly at native web speeds.",
      badge: "Linear Speeds"
    },
    {
      title: "Stripe-inspired student telemetry.",
      desc: "Track understanding via custom SVG progress waveforms, subscriber metrics, and structural grade tables.",
      badge: "Aura Metrics"
    }
  ];

  const handleOtpChange = (index, value) => {
    if (value.length > 1) return;
    const newOtp = [...otpCode];
    newOtp[index] = value;
    setOtpCode(newOtp);

    // Auto-focus next input
    if (value && index < 3) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  const handleAuthSubmit = (e) => {
    if (e) e.preventDefault();
    onAuthComplete();
  };

  return (
    <div style={{
      width: '100%',
      minHeight: '100%',
      backgroundColor: 'var(--bg-primary)',
      display: 'flex',
      flexDirection: 'column',
      padding: '24px',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <AnimatePresence mode="wait">
        
        {/* MODE 1: ONBOARDING CAROUSEL SLIDES */}
        {authMode === 'onboarding' && (
          <motion.div
            key="onboard"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
          >
            {/* Slide Index Badge */}
            <div style={{ display: 'inline-flex', alignSelf: 'flex-start', gap: '6px', backgroundColor: 'var(--accent-blue-light)', padding: '4px 10px', borderRadius: '12px', marginBottom: '32px' }}>
              <span style={{ fontSize: '9px', fontWeight: 700, color: 'var(--accent-blue)', textTransform: 'uppercase' }}>
                {onboardingSlides[onboardSlide].badge}
              </span>
            </div>

            {/* Typography */}
            <h2 className="serif-title" style={{ fontSize: '28px', lineHeight: '1.2', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '16px' }}>
              {onboardingSlides[onboardSlide].title}
            </h2>
            
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '40px' }}>
              {onboardingSlides[onboardSlide].desc}
            </p>

            {/* Slide Indicators */}
            <div style={{ display: 'flex', gap: '6px', marginBottom: '48px' }}>
              {onboardingSlides.map((_, i) => (
                <div 
                  key={i} 
                  style={{
                    width: onboardSlide === i ? '24px' : '6px',
                    height: '6px',
                    borderRadius: '3px',
                    backgroundColor: onboardSlide === i ? 'var(--text-primary)' : 'var(--bg-tertiary)',
                    transition: 'all 0.3s'
                  }}
                />
              ))}
            </div>

            {/* Navigation buttons */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
              <button 
                onClick={() => setAuthMode('login')}
                style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)' }}
              >
                Skip
              </button>

              <button
                onClick={() => {
                  if (onboardSlide < 2) {
                    setOnboardSlide(onboardSlide + 1);
                  } else {
                    setAuthMode('login');
                  }
                }}
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--text-primary)',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        )}

        {/* MODE 2: SIGN IN FORM */}
        {authMode === 'login' && (
          <motion.div
            key="login"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <div style={{ marginBottom: '24px' }}>
              <h2 className="serif-title" style={{ fontSize: '26px', color: 'var(--text-primary)' }}>
                Scholar Gateway
              </h2>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                Enter your credentials or register a sandbox membership.
              </p>
            </div>

            {/* Inputs Form */}
            <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>Email address</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '10px 14px' }}>
                  <Mail size={14} color="var(--text-tertiary)" />
                  <input 
                    type="email" 
                    required 
                    value={emailVal}
                    onChange={(e) => setEmailVal(e.target.value)}
                    placeholder="e.g. julian@lumora.edu" 
                    style={{ border: 'none', background: 'none', width: '100%', outline: 'none', fontSize: '12px', color: 'var(--text-primary)' }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>Security passphrase</label>
                  <button 
                    type="button"
                    onClick={() => setAuthMode('forgot')}
                    style={{ fontSize: '9px', fontWeight: 600, color: 'var(--accent-blue)' }}
                  >
                    Forgot?
                  </button>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '10px 14px' }}>
                  <Lock size={14} color="var(--text-tertiary)" />
                  <input 
                    type="password" 
                    required 
                    defaultValue="lumora123"
                    placeholder="••••••••" 
                    style={{ border: 'none', background: 'none', width: '100%', outline: 'none', fontSize: '12px', color: 'var(--text-primary)' }}
                  />
                </div>
              </div>

              <button
                type="submit"
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '24px',
                  backgroundColor: 'var(--text-primary)',
                  color: 'white',
                  fontSize: '12px',
                  fontWeight: 600,
                  boxShadow: 'var(--shadow-sm)',
                  marginTop: '12px'
                }}
              >
                Sign In to Workspace
              </button>
            </form>

            {/* Social Logins */}
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <span style={{ fontSize: '10px', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Or connect instantly
              </span>
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '10px' }}>
                {['Apple', 'Stripe', 'Google'].map((prov) => (
                  <button
                    key={prov}
                    onClick={() => {
                      setEmailVal(`sandbox_${prov.toLowerCase()}@lumora.edu`);
                      setAuthMode('otp');
                    }}
                    style={{
                      padding: '8px 16px',
                      border: '1px solid var(--border-color)',
                      borderRadius: '16px',
                      fontSize: '11px',
                      fontWeight: 600,
                      color: 'var(--text-secondary)',
                      backgroundColor: 'white'
                    }}
                  >
                    {prov}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                Need access?{' '}
                <button 
                  onClick={() => setAuthMode('register')}
                  style={{ fontWeight: 700, color: 'var(--accent-blue)' }}
                >
                  Register Sandbox
                </button>
              </span>
            </div>
          </motion.div>
        )}

        {/* MODE 3: SANDBOX REGISTER FORM */}
        {authMode === 'register' && (
          <motion.div
            key="register"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <div style={{ marginBottom: '24px' }}>
              <h2 className="serif-title" style={{ fontSize: '26px', color: 'var(--text-primary)' }}>
                Sandbox Access
              </h2>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                Join our premium visual instruction environment.
              </p>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); setAuthMode('otp'); }} style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>Full academic name</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '10px 14px' }}>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. Julian Alvarez" 
                    style={{ border: 'none', background: 'none', width: '100%', outline: 'none', fontSize: '12px', color: 'var(--text-primary)' }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>Email address</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '10px 14px' }}>
                  <Mail size={14} color="var(--text-tertiary)" />
                  <input 
                    type="email" 
                    required 
                    value={emailVal}
                    onChange={(e) => setEmailVal(e.target.value)}
                    placeholder="e.g. julian@lumora.edu" 
                    style={{ border: 'none', background: 'none', width: '100%', outline: 'none', fontSize: '12px', color: 'var(--text-primary)' }}
                  />
                </div>
              </div>

              <button
                type="submit"
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '24px',
                  backgroundColor: 'var(--text-primary)',
                  color: 'white',
                  fontSize: '12px',
                  fontWeight: 600,
                  boxShadow: 'var(--shadow-sm)',
                  marginTop: '12px'
                }}
              >
                Send Gateway OTP Pass
              </button>
            </form>

            <div style={{ textAlign: 'center' }}>
              <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                Have an account?{' '}
                <button 
                  onClick={() => setAuthMode('login')}
                  style={{ fontWeight: 700, color: 'var(--accent-blue)' }}
                >
                  Sign In
                </button>
              </span>
            </div>
          </motion.div>
        )}

        {/* MODE 4: OTP DYNAMIC DUAL VERIFICATION */}
        {authMode === 'otp' && (
          <motion.div
            key="otp"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            style={{ textAlign: 'center' }}
          >
            <div style={{ marginBottom: '24px' }}>
              <h2 className="serif-title" style={{ fontSize: '26px', color: 'var(--text-primary)' }}>
                Verify Gateway
              </h2>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                We've dispatched a sandbox security digit to: <br />
                <strong>{emailVal || "julian@lumora.edu"}</strong>
              </p>
            </div>

            {/* Digit Boxes */}
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginBottom: '24px' }}>
              {[0, 1, 2, 3].map((idx) => (
                <input
                  key={idx}
                  id={`otp-${idx}`}
                  type="number"
                  value={otpCode[idx]}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  style={{
                    width: '48px',
                    height: '52px',
                    borderRadius: '12px',
                    border: '1.5px solid var(--border-color)',
                    textAlign: 'center',
                    fontSize: '20px',
                    fontWeight: 700,
                    outline: 'none',
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--text-primary)'
                  }}
                />
              ))}
            </div>

            <button
              onClick={handleAuthSubmit}
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '24px',
                backgroundColor: 'var(--text-primary)',
                color: 'white',
                fontSize: '12px',
                fontWeight: 600,
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              Verify Passcode
            </button>

            <button
              onClick={() => setAuthMode('login')}
              style={{ display: 'block', margin: '20px auto 0 auto', fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)' }}
            >
              ← Cancel verification
            </button>
          </motion.div>
        )}

        {/* MODE 5: FORGOT PASSWORD */}
        {authMode === 'forgot' && (
          <motion.div
            key="forgot"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <div style={{ marginBottom: '24px' }}>
              <h2 className="serif-title" style={{ fontSize: '26px', color: 'var(--text-primary)' }}>
                Passphrase Vault
              </h2>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                Provide your workspace email to override security locks.
              </p>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); setAuthMode('otp'); }} style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>Email address</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '10px 14px' }}>
                  <Mail size={14} color="var(--text-tertiary)" />
                  <input 
                    type="email" 
                    required 
                    placeholder="e.g. julian@lumora.edu" 
                    style={{ border: 'none', background: 'none', width: '100%', outline: 'none', fontSize: '12px', color: 'var(--text-primary)' }}
                  />
                </div>
              </div>

              <button
                type="submit"
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '24px',
                  backgroundColor: 'var(--text-primary)',
                  color: 'white',
                  fontSize: '12px',
                  fontWeight: 600,
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                Send Restructuring Link
              </button>
            </form>

            <button
              onClick={() => setAuthMode('login')}
              style={{ display: 'block', margin: '0 auto', fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)' }}
            >
              ← Back to sign-in
            </button>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
