import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart2, Users, FilePlus, Brain, ArrowUpRight, Search, 
  MessageSquare, Plus, ChevronRight, Check, AlertCircle, Save, 
  Video, Eye, Calendar, Sparkles, Filter
} from 'lucide-react';

export default function TeacherPortal({ setNotification }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [studentSearch, setStudentSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  
  // Wizard States
  const [wizardStep, setWizardStep] = useState(1);
  const [courseTitle, setCourseTitle] = useState('');
  const [courseCategory, setCourseCategory] = useState('Design');
  const [modules, setModules] = useState(['Introduction to White Space', 'The Grid Anatomy']);
  const [newModule, setNewModule] = useState('');

  // Mock Students Data
  const [students, setStudents] = useState([
    { id: 1, name: "Julian Alvarez", course: "Quiet Luxury in Modern Design", progress: 54, attendance: 96, lastActive: "2h ago", status: "Active" },
    { id: 2, name: "Sophia Laurent", course: "Quiet Luxury in Modern Design", progress: 88, attendance: 98, lastActive: "10m ago", status: "Exemplary" },
    { id: 3, name: "Lucas Vance", course: "The Golden Ratio in Grid Systems", progress: 20, attendance: 75, lastActive: "3d ago", status: "At Risk" },
    { id: 4, name: "Emma Watson", course: "The Golden Ratio in Grid Systems", progress: 74, attendance: 92, lastActive: "1d ago", status: "Active" },
    { id: 5, name: "David Miller", course: "Organic Architecture & Comfort", progress: 5, attendance: 68, lastActive: "5d ago", status: "At Risk" }
  ]);

  const triggerNotification = (message, type = 'general') => {
    setNotification({ message, type });
  };

  const handleCreateCourse = (e) => {
    e.preventDefault();
    if (!courseTitle.trim()) return;
    triggerNotification(`Curriculum "${courseTitle}" successfully drafted!`, 'general');
    // Reset wizard
    setCourseTitle('');
    setWizardStep(1);
    setModules(['Introduction to White Space', 'The Grid Anatomy']);
    setActiveTab('overview');
  };

  const addModule = () => {
    if (!newModule.trim()) return;
    setModules([...modules, newModule]);
    setNewModule('');
    triggerNotification('Syllabus unit added', 'general');
  };

  // Filtered Students
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(studentSearch.toLowerCase()) || 
                          student.course.toLowerCase().includes(studentSearch.toLowerCase());
    
    if (statusFilter === 'all') return matchesSearch;
    return matchesSearch && student.status.toLowerCase() === statusFilter.toLowerCase();
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Scrollable Main Area */}
      <div style={{ flex: 1, padding: '16px 20px' }}>
        
        {/* TAB 1: OVERVIEW & ANALYTICS */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <span style={{ fontSize: '10px', fontWeight: 600, color: 'var(--accent-green)', letterSpacing: '0.05em' }}>
                  FACULTY BOARD
                </span>
                <h2 className="serif-title" style={{ fontSize: '24px', color: 'var(--text-primary)', marginTop: '2px' }}>
                  Aura Analytics
                </h2>
              </div>
              <div style={{ width: '38px', height: '38px', borderRadius: '50%', backgroundColor: 'var(--accent-green-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Brain size={18} color="var(--accent-green)" />
              </div>
            </div>

            {/* Micro Dashboard KPI metrics */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
              <div className="luxury-card" style={{ padding: '12px 14px', borderRadius: '16px' }}>
                <span style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>Enrollment</span>
                <h3 style={{ fontSize: '20px', fontWeight: 700, marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  142 
                  <span style={{ fontSize: '10px', color: 'var(--accent-green)', fontWeight: 500 }}>+12%</span>
                </h3>
              </div>
              
              <div className="luxury-card" style={{ padding: '12px 14px', borderRadius: '16px' }}>
                <span style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>Engagement</span>
                <h3 style={{ fontSize: '20px', fontWeight: 700, marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  88%
                  <span style={{ fontSize: '10px', color: 'var(--accent-green)', fontWeight: 500 }}>+3%</span>
                </h3>
              </div>
            </div>

            {/* Custom SVG Student Growth Chart (Stripe Inspired) */}
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '10px' }}>
                Student Progress Wave
              </h3>
              
              <div className="luxury-card" style={{ padding: '16px', borderRadius: '18px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <svg width="280" height="100" viewBox="0 0 280 100" style={{ overflow: 'visible' }}>
                  {/* Grid Lines */}
                  <line x1="0" y1="80" x2="280" y2="80" stroke="rgba(0,0,0,0.03)" strokeWidth="1" />
                  <line x1="0" y1="50" x2="280" y2="50" stroke="rgba(0,0,0,0.03)" strokeWidth="1" />
                  <line x1="0" y1="20" x2="280" y2="20" stroke="rgba(0,0,0,0.03)" strokeWidth="1" />
                  
                  {/* Linear gradient definitions */}
                  <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--accent-green)" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="var(--accent-green)" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Shaded Area */}
                  <path 
                    d="M0 90 Q40 80 80 50 T160 30 T240 10 T280 10 L280 100 L0 100 Z" 
                    fill="url(#chartGrad)" 
                  />

                  {/* Stroke Line */}
                  <motion.path 
                    d="M0 90 Q40 80 80 50 T160 30 T240 10 T280 10" 
                    fill="none" 
                    stroke="var(--accent-green)" 
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                  />

                  {/* Highlights Dots */}
                  <circle cx="80" cy="50" r="4" fill="white" stroke="var(--accent-green)" strokeWidth="2" />
                  <circle cx="160" cy="30" r="4" fill="white" stroke="var(--accent-green)" strokeWidth="2" />
                  <circle cx="240" cy="10" r="4" fill="white" stroke="var(--accent-green)" strokeWidth="2" />
                </svg>
                
                {/* Months X Axis */}
                <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', fontSize: '9px', color: 'var(--text-tertiary)', marginTop: '8px' }}>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May (Active)</span>
                </div>
              </div>
            </div>

            {/* AI Insights Panel */}
            <div style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                <Sparkles size={14} color="var(--accent-orange)" />
                <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>
                  Advisor Insights
                </h3>
              </div>
              
              <div 
                className="luxury-card" 
                style={{ padding: '16px', borderRadius: '18px', border: '1px solid rgba(199, 110, 75, 0.15)' }}
              >
                <div style={{ display: 'flex', gap: '10px', alignItems: 'start' }}>
                  <AlertCircle size={18} color="var(--accent-orange)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <h4 style={{ fontSize: '12px', fontWeight: 700 }}>2 Students flagged "At Risk"</h4>
                    <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: '1.4' }}>
                      Lucas Vance and David Miller have lagged behind on grid alignment practices. We suggest dispatching an automated review module.
                    </p>
                    <button
                      onClick={() => {
                        triggerNotification('Automated study guides dispatched!', 'general');
                      }}
                      style={{
                        marginTop: '12px',
                        padding: '6px 12px',
                        borderRadius: '12px',
                        backgroundColor: 'var(--text-primary)',
                        color: 'white',
                        fontSize: '9px',
                        fontWeight: 600
                      }}
                    >
                      Resolve & Send Module
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: ROSTER & DATA TABLES */}
        {activeTab === 'roster' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div style={{ marginBottom: '16px' }}>
              <span style={{ fontSize: '10px', fontWeight: 600, color: 'var(--accent-green)', letterSpacing: '0.05em' }}>
                ACADEMIC ROSTER
              </span>
              <h2 className="serif-title" style={{ fontSize: '24px', color: 'var(--text-primary)' }}>
                Student Lifecycles
              </h2>
            </div>

            {/* Filter buttons & Search */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                padding: '8px 12px',
                borderRadius: '20px'
              }}>
                <Search size={14} color="var(--text-secondary)" />
                <input 
                  type="text" 
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                  placeholder="Search students..." 
                  style={{ border: 'none', background: 'none', width: '100%', outline: 'none', fontSize: '11px', color: 'var(--text-primary)' }}
                />
              </div>

              {/* Tag filters */}
              <div style={{ display: 'flex', gap: '6px' }}>
                {[
                  { key: 'all', label: 'All' },
                  { key: 'exemplary', label: 'Exemplary' },
                  { key: 'active', label: 'Active' },
                  { key: 'at risk', label: 'At Risk' }
                ].map((btn) => (
                  <button
                    key={btn.key}
                    onClick={() => {
                      setStatusFilter(btn.key);
                      triggerNotification(`Filtered by ${btn.label}`, 'general');
                    }}
                    style={{
                      padding: '4px 10px',
                      borderRadius: '10px',
                      fontSize: '9px',
                      fontWeight: 600,
                      backgroundColor: statusFilter === btn.key ? 'var(--accent-green-light)' : 'white',
                      border: statusFilter === btn.key ? '1px solid var(--accent-green)' : '1px solid var(--border-color)',
                      color: statusFilter === btn.key ? 'var(--accent-green)' : 'var(--text-secondary)'
                    }}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Students Data Grid (Mobile optimized table) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {filteredStudents.map((st) => (
                <div 
                  key={st.id}
                  className="luxury-card"
                  style={{ padding: '14px', borderRadius: '16px' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <h4 style={{ fontSize: '13px', fontWeight: 700 }}>{st.name}</h4>
                    <span style={{
                      fontSize: '8px',
                      fontWeight: 700,
                      padding: '2px 8px',
                      borderRadius: '8px',
                      backgroundColor: st.status === 'Exemplary' ? 'var(--accent-blue-light)' : st.status === 'Active' ? 'var(--accent-green-light)' : 'var(--accent-orange-light)',
                      color: st.status === 'Exemplary' ? 'var(--accent-blue)' : st.status === 'Active' ? 'var(--accent-green)' : 'var(--accent-orange)'
                    }}>
                      {st.status}
                    </span>
                  </div>
                  
                  <p style={{ fontSize: '10px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                    {st.course}
                  </p>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '10px' }}>
                    <div>
                      <span style={{ color: 'var(--text-tertiary)' }}>Progress: </span>
                      <strong style={{ color: 'var(--text-primary)' }}>{st.progress}%</strong>
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-tertiary)' }}>Attendance: </span>
                      <strong style={{ color: 'var(--text-primary)' }}>{st.attendance}%</strong>
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px', paddingTop: '8px', borderTop: '1px solid rgba(0,0,0,0.03)' }}>
                    <button
                      onClick={() => triggerNotification(`Mock chat opened for ${st.name}`, 'general')}
                      style={{
                        flex: 1,
                        padding: '6px',
                        borderRadius: '8px',
                        backgroundColor: 'var(--bg-secondary)',
                        fontSize: '9px',
                        fontWeight: 600,
                        color: 'var(--text-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '4px'
                      }}
                    >
                      <MessageSquare size={10} /> Message
                    </button>
                    
                    <button
                      onClick={() => {
                        // Dynamically boost progress as a cool developer interactable cheat!
                        setStudents(prev => prev.map(s => s.id === st.id ? { ...s, progress: Math.min(s.progress + 10, 100) } : s));
                        triggerNotification(`Boosted progress for ${st.name}!`, 'general');
                      }}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '8px',
                        backgroundColor: 'var(--accent-green-light)',
                        fontSize: '9px',
                        fontWeight: 600,
                        color: 'var(--accent-green)'
                      }}
                    >
                      +10% Progress
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* TAB 3: COURSE CREATION WIZARD */}
        {activeTab === 'creator' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div style={{ marginBottom: '16px' }}>
              <span style={{ fontSize: '10px', fontWeight: 600, color: 'var(--accent-green)', letterSpacing: '0.05em' }}>
                CURRICULUM DRAFT
              </span>
              <h2 className="serif-title" style={{ fontSize: '24px', color: 'var(--text-primary)' }}>
                Course Architect
              </h2>
            </div>

            {/* Stepper Wizard Indicator */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', padding: '0 8px' }}>
              {[1, 2, 3].map((step) => (
                <div key={step} style={{ display: 'flex', alignItems: 'center', flex: step !== 3 ? 1 : 'none' }}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: step <= wizardStep ? 'var(--accent-green)' : 'var(--bg-tertiary)',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '10px',
                    fontWeight: 700
                  }}>
                    {step < wizardStep ? <Check size={12} /> : step}
                  </div>
                  {step !== 3 && (
                    <div style={{
                      flex: 1,
                      height: '2px',
                      backgroundColor: step < wizardStep ? 'var(--accent-green)' : 'var(--bg-tertiary)',
                      margin: '0 8px'
                    }} />
                  )}
                </div>
              ))}
            </div>

            {/* Wizard Form container */}
            <form onSubmit={handleCreateCourse} className="luxury-card" style={{ padding: '16px', borderRadius: '18px' }}>
              
              {/* STEP 1: Basic Info */}
              {wizardStep === 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <h4 style={{ fontSize: '13px', fontWeight: 700, marginBottom: '12px' }}>Step 1: Core Details</h4>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
                    <div>
                      <label style={{ fontSize: '10px', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Course Title</label>
                      <input 
                        type="text" 
                        value={courseTitle}
                        onChange={(e) => setCourseTitle(e.target.value)}
                        placeholder="e.g. Symmetry in Organic Forms"
                        style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--border-color)', outline: 'none', fontSize: '11px' }}
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: '10px', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Category</label>
                      <select 
                        value={courseCategory}
                        onChange={(e) => setCourseCategory(e.target.value)}
                        style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--border-color)', outline: 'none', fontSize: '11px', backgroundColor: 'white' }}
                      >
                        <option>Aesthetics</option>
                        <option>Architecture</option>
                        <option>Mathematics</option>
                        <option>Minimalism</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={!courseTitle.trim()}
                    onClick={() => setWizardStep(2)}
                    style={{
                      width: '100%',
                      padding: '10px',
                      borderRadius: '20px',
                      backgroundColor: courseTitle.trim() ? 'var(--text-primary)' : 'var(--bg-tertiary)',
                      color: 'white',
                      fontSize: '11px',
                      fontWeight: 600
                    }}
                  >
                    Next Stage
                  </button>
                </motion.div>
              )}

              {/* STEP 2: Syllabus Modules */}
              {wizardStep === 2 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <h4 style={{ fontSize: '13px', fontWeight: 700, marginBottom: '12px' }}>Step 2: Course Modules</h4>
                  
                  {/* Modules List */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '14px' }}>
                    {modules.map((mod, index) => (
                      <div key={index} style={{ padding: '8px 12px', backgroundColor: 'var(--bg-secondary)', borderRadius: '8px', fontSize: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>Unit {index + 1}: {mod}</span>
                        <Check size={10} color="var(--accent-green)" />
                      </div>
                    ))}
                  </div>

                  {/* Add module input */}
                  <div style={{ display: 'flex', gap: '6px', marginBottom: '16px' }}>
                    <input 
                      type="text" 
                      value={newModule}
                      onChange={(e) => setNewModule(e.target.value)}
                      placeholder="Add lesson units..."
                      style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', border: '1px solid var(--border-color)', outline: 'none', fontSize: '10px' }}
                    />
                    <button
                      type="button"
                      onClick={addModule}
                      style={{
                        padding: '8px 12px',
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '8px',
                        fontSize: '10px',
                        fontWeight: 600
                      }}
                    >
                      Add
                    </button>
                  </div>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      type="button"
                      onClick={() => setWizardStep(1)}
                      style={{
                        flex: 1,
                        padding: '10px',
                        borderRadius: '20px',
                        backgroundColor: 'var(--bg-secondary)',
                        color: 'var(--text-secondary)',
                        fontSize: '11px',
                        fontWeight: 600
                      }}
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setWizardStep(3)}
                      style={{
                        flex: 1,
                        padding: '10px',
                        borderRadius: '20px',
                        backgroundColor: 'var(--text-primary)',
                        color: 'white',
                        fontSize: '11px',
                        fontWeight: 600
                      }}
                    >
                      Continue
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: Preview & Submit */}
              {wizardStep === 3 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{ textAlign: 'center' }}
                >
                  <CheckCircle size={32} color="var(--accent-green)" style={{ margin: '0 auto 12px auto' }} />
                  <h4 style={{ fontSize: '13px', fontWeight: 700, marginBottom: '6px' }}>Review & Publish</h4>
                  <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                    You are publishing a <strong>{courseCategory}</strong> curriculum: <strong>"{courseTitle}"</strong> containing {modules.length} lessons.
                  </p>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      type="button"
                      onClick={() => setWizardStep(2)}
                      style={{
                        flex: 1,
                        padding: '10px',
                        borderRadius: '20px',
                        backgroundColor: 'var(--bg-secondary)',
                        color: 'var(--text-secondary)',
                        fontSize: '11px',
                        fontWeight: 600
                      }}
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      style={{
                        flex: 1,
                        padding: '10px',
                        borderRadius: '20px',
                        backgroundColor: 'var(--accent-green)',
                        color: 'white',
                        fontSize: '11px',
                        fontWeight: 600
                      }}
                    >
                      Submit Draft
                    </button>
                  </div>
                </motion.div>
              )}
            </form>
          </motion.div>
        )}

      </div>

      {/* TEACHER BOTTOM NAV */}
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
          { key: 'overview', icon: BarChart2, label: 'Aura Board' },
          { key: 'roster', icon: Users, label: 'Roster' },
          { key: 'creator', icon: FilePlus, label: 'Architect' }
        ].map((tab) => {
          const isActive = activeTab === tab.key;
          const Icon = tab.icon;
          return (
            <button
              key={tab.key}
              onClick={() => {
                setActiveTab(tab.key);
                triggerNotification(`Switched teacher view to ${tab.label}`, 'general');
              }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                color: isActive ? 'var(--accent-green)' : 'var(--text-tertiary)',
                position: 'relative'
              }}
            >
              <Icon size={18} style={{ strokeWidth: isActive ? 2.5 : 2 }} />
              <span style={{ fontSize: '9px', fontWeight: isActive ? 700 : 500 }}>
                {tab.label}
              </span>
              
              {isActive && (
                <motion.div
                  layoutId="activeTeacherIndicator"
                  style={{
                    position: 'absolute',
                    top: '-6px',
                    width: '16px',
                    height: '2.5px',
                    backgroundColor: 'var(--accent-green)',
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
