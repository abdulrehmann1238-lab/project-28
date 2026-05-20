import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, ShieldCheck, Flame, BookOpen, Compass, Award, ArrowUpRight, 
  Menu, X, Check, ChevronDown, Radio, HelpCircle, Activity
} from 'lucide-react';

export default function LandingPage({ phoneFrame, onEnterImmersive }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const faqData = [
    {
      q: "What makes Lumora different from traditional education apps?",
      a: "Lumora is built like an operating system for deep learning rather than a CRUD storage. We utilize calm stone grays, Alabaster spaces, and quiet serif typography to reduce visual fatigue, combined with spring-physics gamification streaks to trigger focus rather than high-dopamine distraction loops."
    },
    {
      q: "Can I use the AI Scholar offline?",
      a: "Yes. Our AI core incorporates local model compression layers, meaning standard definitions, design principles, and code token references compile instantly in offline sandbox modes."
    },
    {
      q: "How does the faculty course editor work?",
      a: "Our Course Architect is a 3-step structured wizard that compiles syllabus grids, processes lessons, and publishes global classes to the platform roster instantly with Zero Latency."
    }
  ];

  return (
    <div style={{ backgroundColor: 'var(--bg-primary)', position: 'relative', width: '100%' }}>
      {/* Decorative Blur Orbs */}
      <div className="ambient-orb ambient-orb-1" />
      <div className="ambient-orb ambient-orb-2" />

      {/* TOP STICKY NAVBAR */}
      <nav style={{
        position: 'sticky',
        top: 0,
        zIndex: 99,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '18px 40px',
        backgroundColor: 'rgba(250, 249, 246, 0.8)',
        borderBottom: '1px solid var(--border-color)',
        backdropFilter: 'blur(20px)',
        width: '100%'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <svg width="24" height="24" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 15 L80 35 L80 65 L50 85 L20 65 L20 35 Z" stroke="var(--text-primary)" strokeWidth="4" />
            <path d="M38 40 L50 32 L62 40 L62 60 L50 68 L38 60 Z" stroke="var(--accent-orange)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span style={{ fontFamily: "'Cinzel', serif", fontSize: '18px', fontWeight: 600, letterSpacing: '0.15em' }}>
            LUMORA
          </span>
        </div>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: '28px', alignItems: 'center' }} className="desktop-only">
          {[
            { label: 'Curriculum', id: 'curriculum' },
            { label: 'Aura Metrics', id: 'aurametrics' },
            { label: 'Faculty', id: 'faculty' },
            { label: 'Pricing', id: 'pricing' }
          ].map((link) => (
            <a 
              key={link.id} 
              href={`#${link.id}`}
              style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
            >
              {link.label}
            </a>
          ))}
          
          <button
            onClick={onEnterImmersive}
            style={{
              padding: '8px 16px',
              borderRadius: '20px',
              backgroundColor: 'var(--text-primary)',
              color: 'white',
              fontSize: '12px',
              fontWeight: 600,
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            Launch Fullscreen
          </button>
        </div>

        {/* Mobile menu toggle button */}
        <button 
          className="mobile-only" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{ color: 'var(--text-primary)' }}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* MOBILE NAV OVERLAY */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              position: 'fixed',
              top: '64px',
              left: 0,
              width: '100%',
              backgroundColor: 'var(--bg-primary)',
              padding: '24px 40px',
              borderBottom: '1px solid var(--border-color)',
              zIndex: 98,
              boxShadow: 'var(--shadow-md)'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { label: 'Curriculum', id: 'curriculum' },
                { label: 'Aura Metrics', id: 'aurametrics' },
                { label: 'Faculty', id: 'faculty' },
                { label: 'Pricing', id: 'pricing' }
              ].map((link) => (
                <a 
                  key={link.id} 
                  href={`#${link.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ fontSize: '15px', fontWeight: 500, color: 'var(--text-secondary)', textDecoration: 'none' }}
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onEnterImmersive();
                }}
                style={{
                  padding: '12px',
                  borderRadius: '24px',
                  backgroundColor: 'var(--text-primary)',
                  color: 'white',
                  fontSize: '13px',
                  fontWeight: 600,
                  width: '100%'
                }}
              >
                Launch Immersive Mobile View
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN HERO GRID (Cinematic Split Screen Showcase) */}
      <section style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '60px 40px 100px 40px',
        display: 'grid',
        gridTemplateColumns: '1.2fr 0.8fr',
        gap: '60px',
        alignItems: 'center'
      }} className="hero-split-grid">
        
        {/* Left Column: Typography & CTAs */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: 'var(--accent-blue-light)', padding: '6px 14px', borderRadius: '30px', marginBottom: '24px', border: '1px solid rgba(46,94,119,0.1)' }}>
            <Sparkles size={14} color="var(--accent-blue)" />
            <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--accent-blue)', letterSpacing: '0.05em' }}>
              INTRODUCING THE MVP STAGE
            </span>
          </div>

          <h1 className="serif-title" style={{
            fontSize: 'clamp(36px, 5vw, 56px)',
            lineHeight: '1.1',
            fontWeight: 500,
            color: 'var(--text-primary)',
            marginBottom: '24px',
            letterSpacing: '-0.02em'
          }}>
            The luxury operating system for human understanding.
          </h1>

          <p style={{
            fontSize: '16px',
            lineHeight: '1.6',
            color: 'var(--text-secondary)',
            marginBottom: '36px',
            maxWidth: '540px'
          }}>
            A highly crafted mobile educational playground. Combining the calm serenity of Headspace, the spacing rhythm of Apple, the performance speed of Linear, and Stripe's metric clarity.
          </p>

          {/* Action CTAs */}
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '48px' }}>
            <button
              onClick={onEnterImmersive}
              style={{
                padding: '14px 28px',
                borderRadius: '30px',
                backgroundColor: 'var(--text-primary)',
                color: 'white',
                fontSize: '13px',
                fontWeight: 600,
                boxShadow: 'var(--shadow-lg)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              Launch Standalone Portal <ArrowUpRight size={16} />
            </button>
            <a
              href="#pricing"
              style={{
                padding: '14px 28px',
                borderRadius: '30px',
                backgroundColor: 'white',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
                fontSize: '13px',
                fontWeight: 600,
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              View Membership
            </a>
          </div>

          {/* Core Mini Metrics */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '24px',
            borderTop: '1px solid var(--border-color)',
            paddingTop: '32px'
          }}>
            {[
              { value: "60fps", label: "Animation Flow" },
              { value: "14ms", label: "Database Telemetry" },
              { value: "0%", label: "Harsh Neons" }
            ].map((stat, idx) => (
              <div key={idx}>
                <h3 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-primary)' }}>{stat.value}</h3>
                <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '4px' }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Simulated phone device embed */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: 'flex', justifyContent: 'center' }}
        >
          {phoneFrame}
        </motion.div>
      </section>

      {/* THE FOUR PILLARS SECTION */}
      <section id="curriculum" style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '80px 40px',
        borderTop: '1px solid var(--border-color)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--accent-orange)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            ENGINEERING ATTRIBUTES
          </span>
          <h2 className="serif-title" style={{ fontSize: '36px', color: 'var(--text-primary)', marginTop: '8px' }}>
            Four Pillars of Design
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '24px'
        }}>
          {[
            { title: "Apple Aesthetics", desc: "Alabaster spacings, stone palettes, serif typography. Zero neon hacker shapes. Clean visual premium elegance.", icon: Compass, color: "var(--accent-blue-light)" },
            { title: "Linear Speeds", desc: "Buttery smooth 60fps spring transitions. Page morphs, quick tab swipes, zero re-render structural latency.", icon: Activity, color: "var(--accent-green-light)" },
            { title: "Stripe Analytics", desc: "Interactive customized SVG progress wave forms, concentric subscription segments, and clean rosters.", icon: ShieldCheck, color: "var(--accent-orange-light)" },
            { title: "Duolingo Gamification", desc: "Organic rust orange learning streak flame loops, dynamic badges, milestones, and verifiable PDF diplomas.", icon: Flame, color: "var(--bg-secondary)" }
          ].map((feat, idx) => (
            <div 
              key={idx}
              className="luxury-card"
              style={{ padding: '24px', borderRadius: '20px' }}
            >
              <div style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                backgroundColor: feat.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px'
              }}>
                <feat.icon size={20} color="var(--text-primary)" />
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '10px' }}>{feat.title}</h3>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AURA METRICS SHOWCASE SECTION */}
      <section id="aurametrics" style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '80px 40px',
        borderTop: '1px solid var(--border-color)'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: '60px',
          alignItems: 'center'
        }} className="hero-split-grid">
          <div>
            <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--accent-blue)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              TELEMETRY & LOGGING
            </span>
            <h2 className="serif-title" style={{ fontSize: '36px', color: 'var(--text-primary)', marginTop: '8px', marginBottom: '20px' }}>
              Real-time Scholar Telemetry
            </h2>
            <p style={{ fontSize: '14px', lineHeight: '1.6', color: 'var(--text-secondary)', marginBottom: '24px' }}>
              Lumora features high-fidelity progress maps tracking student interaction down to the millisecond. Inspired by Stripe's transaction dashboards, our telemetry engine details daily focus logs, modular study streak waves, and active performance graphs.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                "Custom visual SVG activity grids measuring daily consistency.",
                "Global server response times and database telemetry monitoring.",
                "Granular focus counts reporting deep-flow Pomodoro sessions."
              ].map((benefit, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'center', fontSize: '12px', color: 'var(--text-primary)' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-blue)' }} />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="luxury-card" style={{ padding: '24px', borderRadius: '24px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-tertiary)' }}>TELEMETRY.LOG</span>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent-green)', animation: 'ping 1.5s infinite' }} />
            </div>
            {/* Visual SVG Wave mock inside card */}
            <svg width="100%" height="80" viewBox="0 0 300 80" style={{ overflow: 'visible', marginBottom: '16px' }}>
              <path d="M0 60 Q50 30 100 55 T200 15 T300 10" fill="none" stroke="var(--accent-blue)" strokeWidth="3" />
              <circle cx="200" cy="15" r="4" fill="white" stroke="var(--accent-blue)" strokeWidth="2.5" />
            </svg>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '11px' }}>
              <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '10px', borderRadius: '12px' }}>
                <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '9px' }}>Latency</span>
                <strong>14.2ms avg</strong>
              </div>
              <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '10px', borderRadius: '12px' }}>
                <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '9px' }}>DB Status</span>
                <strong style={{ color: 'var(--accent-green)' }}>Syncing...</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FACULTY SHOWCASE SECTION */}
      <section id="faculty" style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '80px 40px',
        borderTop: '1px solid var(--border-color)'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '0.9fr 1.1fr',
          gap: '60px',
          alignItems: 'center'
        }} className="hero-split-grid">
          <div className="luxury-card" style={{ padding: '28px', borderRadius: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <div style={{ width: '38px', height: '38px', borderRadius: '10px', backgroundColor: 'var(--accent-green-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <BookOpen size={18} color="var(--accent-green)" />
              </div>
              <div>
                <h4 style={{ fontSize: '13px', fontWeight: 700 }}>Course Architect</h4>
                <span style={{ fontSize: '9px', color: 'var(--text-secondary)' }}>Status: Active Wizard Draft</span>
              </div>
            </div>
            {/* Form simulation items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '10px', backgroundColor: 'var(--bg-secondary)', borderRadius: '12px', fontSize: '11px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '6px' }}>
                <span>Unit 1: White Space Anatomy</span>
                <span style={{ color: 'var(--accent-green)' }}>✓</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '4px' }}>
                <span>Unit 2: The Golden Ratio</span>
                <span style={{ color: 'var(--accent-green)' }}>✓</span>
              </div>
            </div>
            <button style={{ padding: '10px', backgroundColor: 'var(--text-primary)', color: 'white', border: 'none', borderRadius: '20px', fontSize: '10px', fontWeight: 600 }}>
              Deploy to Platform
            </button>
          </div>
          <div>
            <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--accent-green)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              FACULTY CORE
            </span>
            <h2 className="serif-title" style={{ fontSize: '36px', color: 'var(--text-primary)', marginTop: '8px', marginBottom: '20px' }}>
              Empowering Curators & Authors
            </h2>
            <p style={{ fontSize: '14px', lineHeight: '1.6', color: 'var(--text-secondary)', marginBottom: '24px' }}>
              Our step-by-step Course Architect empowers educators to draft, compile, and broadcast design structures in seconds. Instantly review pending student lifecycle logs, resolve at-risk alerts, and dispatch direct feedback templates via secure hotlines.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                "Three-stage module syllabus wizard builder.",
                "Filterable rosters organizing student progression statuses.",
                "Global Broadcaster dispatching instant notifications to user notches."
              ].map((benefit, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'center', fontSize: '12px', color: 'var(--text-primary)' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-green)' }} />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DETAILED COMPARATIVE MEMBERSHIP PRICING */}
      <section id="pricing" style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '80px 40px',
        borderTop: '1px solid var(--border-color)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--accent-blue)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            SELECT YOUR ACCESS
          </span>
          <h2 className="serif-title" style={{ fontSize: '36px', color: 'var(--text-primary)', marginTop: '8px' }}>
            Transparent Memberships
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '30px',
          alignItems: 'stretch'
        }}>
          {[
            {
              name: "Scholar Student",
              price: "$0",
              desc: "Simulated sandbox databases and active local UI features.",
              features: [
                "AI welcome dashboard tracking",
                "Mock course video module",
                "Functional Pomodoro Focus system",
                "Unlockable milestone badges"
              ],
              popular: false
            },
            {
              name: "Luxury Premium",
              price: "$15",
              desc: "Complete access to AI Scholar tutor streams & custom SVG tracking graphs.",
              features: [
                "Everything in Scholar Student",
                "Advanced AI Scholar stream engine",
                "Stripe-style SVG learning heatmaps",
                "Verifiable digital PDF certificates",
                "Dynamic Island sync alarms"
              ],
              popular: true
            },
            {
              name: "Faculty Institution",
              price: "Bespoke",
              desc: "Bespoke multi-student monitoring and direct course creation publishing.",
              features: [
                "Full Faculty overview dashboard",
                "Searchable Student Lifecycle rosters",
                "Multi-step Course Architect wizard",
                "Global Broadcaster integration",
                "Telemetry health analytics monitors"
              ],
              popular: false
            }
          ].map((tier, idx) => (
            <div 
              key={idx}
              className="luxury-card"
              style={{
                padding: '32px 28px',
                borderRadius: '24px',
                border: tier.popular ? '1.5px solid var(--accent-blue)' : '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                background: tier.popular ? 'linear-gradient(180deg, var(--bg-card) 0%, var(--accent-blue-light) 100%)' : 'var(--bg-card)'
              }}
            >
              {tier.popular && (
                <span style={{
                  position: 'absolute',
                  top: '-12px',
                  right: '24px',
                  background: 'var(--accent-blue)',
                  color: 'white',
                  fontSize: '9px',
                  fontWeight: 700,
                  padding: '4px 10px',
                  borderRadius: '10px',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase'
                }}>
                  Most Premium
                </span>
              )}
              
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
                {tier.name}
              </h3>
              
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '14px' }}>
                <span style={{ fontSize: '32px', fontWeight: 800, color: 'var(--text-primary)' }}>{tier.price}</span>
                {tier.price !== 'Bespoke' && <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>/ month</span>}
              </div>

              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '24px', lineHeight: '1.5', flexShrink: 0 }}>
                {tier.desc}
              </p>

              <div style={{ height: '1px', backgroundColor: 'var(--border-color)', marginBottom: '24px' }} />

              {/* Feature items */}
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 32px 0', display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
                {tier.features.map((feat, fIdx) => (
                  <li key={fIdx} style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '11px', color: 'var(--text-primary)' }}>
                    <Check size={12} color="var(--accent-blue)" style={{ flexShrink: 0 }} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={onEnterImmersive}
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '24px',
                  backgroundColor: tier.popular ? 'var(--accent-blue)' : 'var(--text-primary)',
                  color: 'white',
                  fontSize: '12px',
                  fontWeight: 600,
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                Access Demo Workspace
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ACCORDION FAQ SECTION */}
      <section style={{
        maxWidth: '720px',
        margin: '0 auto',
        padding: '80px 40px 120px 40px',
        borderTop: '1px solid var(--border-color)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2 className="serif-title" style={{ fontSize: '32px', color: 'var(--text-primary)' }}>
            Curriculum FAQ
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {faqData.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div 
                key={idx}
                className="luxury-card"
                style={{ padding: '16px 20px', borderRadius: '16px', overflow: 'hidden', cursor: 'pointer' }}
                onClick={() => setActiveFaq(isOpen ? null : idx)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h4 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', paddingRight: '12px' }}>
                    {faq.q}
                  </h4>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown size={16} color="var(--text-secondary)" />
                  </motion.div>
                </div>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0, marginTop: 0 }}
                      animate={{ height: 'auto', opacity: 0.85, marginTop: 10 }}
                      exit={{ height: 0, opacity: 0, marginTop: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: '1.6' }}
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* ELEGANT EDITORIAL FOOTER */}
      <footer style={{
        backgroundColor: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-color)',
        padding: '60px 40px 40px 40px',
        width: '100%'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr',
          gap: '40px',
          marginBottom: '40px'
        }} className="footer-columns">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <svg width="20" height="20" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 15 L80 35 L80 65 L50 85 L20 65 L20 35 Z" stroke="var(--text-primary)" strokeWidth="5" />
                <path d="M38 40 L50 32 L62 40 L62 60 L50 68 L38 60 Z" stroke="var(--accent-orange)" strokeWidth="7" />
              </svg>
              <span style={{ fontFamily: "'Cinzel', serif", fontSize: '15px', fontWeight: 600, letterSpacing: '0.15em' }}>
                LUMORA
              </span>
            </div>
            <p style={{ fontSize: '11px', color: 'var(--text-secondary)', maxWidth: '280px', lineHeight: '1.6' }}>
              Crafting premium digital environments for the world's most selective institutions. Inspired by natural stone, architectural rhythm, and absolute performance clarity.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)', marginBottom: '16px' }}>
              Aesthetic Systems
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '11px' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Apple Spacing Guides</span>
              <span style={{ color: 'var(--text-secondary)' }}>Stripe Telemetry Forms</span>
              <span style={{ color: 'var(--text-secondary)' }}>Linear Transition Physics</span>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)', marginBottom: '16px' }}>
              Global Health
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '11px' }}>
              <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-green)' }} />
                Postgres Sync: Online
              </span>
              <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-green)' }} />
                AI Scholar Agent: Active
              </span>
            </div>
          </div>
        </div>

        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          borderTop: '1px solid rgba(107,100,94,0.06)',
          paddingTop: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '10px',
          color: 'var(--text-tertiary)',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          <span>© 2026 Lumora Systems Ltd. All rights reserved.</span>
          <span>Designed & developed by elite ex-Apple + Stripe frontends.</span>
        </div>
      </footer>
    </div>
  );
}
