import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, BookOpen, Sparkles, Clock, Award, Play, Pause, CheckCircle, 
  ArrowRight, Search, Flame, Calendar, Trophy, ChevronRight, Send, 
  User, Bookmark, Library, Compass, Check, AlertCircle, RefreshCw
} from 'lucide-react';

export default function StudentPortal({ setNotification }) {
  const [activeTab, setActiveTab] = useState('home');
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoProgress, setVideoProgress] = useState(35);
  const [selectedCourse, setSelectedCourse] = useState(null);
  
  // Pomodoro States
  const [pomoTime, setPomoTime] = useState(1500); // 25 mins
  const [pomoActive, setPomoActive] = useState(false);
  const [pomoSession, setPomoSession] = useState('work'); // work or break
  const pomoTimerRef = useRef(null);

  // AI Chat States
  const [chatMessages, setChatMessages] = useState([
    { id: 1, type: 'ai', text: "Hello! I am Lumora's AI Scholar. I can explain any design, styling, or architecture concept in simple terms. What are you studying today?" }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Heatmap Data (4 weeks of mock activity)
  const heatmapData = [
    [2, 0, 1, 3, 0, 2, 4], // Week 1
    [0, 1, 2, 0, 3, 1, 2], // Week 2
    [3, 4, 2, 1, 0, 2, 3], // Week 3
    [2, 3, 4, 3, 2, 4, 1]  // Week 4 (Latest - high streaks!)
  ];

  // Quiz States in Video
  const [showQuiz, setShowQuiz] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Quick Action Notification
  const triggerNotification = (message, type = 'general') => {
    setNotification({ message, type });
  };

  // Pomodoro countdown logic
  useEffect(() => {
    if (pomoActive) {
      pomoTimerRef.current = setInterval(() => {
        setPomoTime((prev) => {
          if (prev <= 1) {
            clearInterval(pomoTimerRef.current);
            setPomoActive(false);
            const nextSession = pomoSession === 'work' ? 'break' : 'work';
            setPomoSession(nextSession);
            setPomoTime(nextSession === 'work' ? 1500 : 300);
            triggerNotification(
              nextSession === 'work' ? 'Time to focus!' : 'Take a luxury break!', 
              'timer'
            );
            return nextSession === 'work' ? 1500 : 300;
          }
          // Send micro update every 30s to Dynamic Island
          if (prev % 30 === 0) {
            const mins = Math.floor(prev / 60);
            triggerNotification(`Focus Timer: ${mins}m left`, 'timer');
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (pomoTimerRef.current) clearInterval(pomoTimerRef.current);
    }
    return () => {
      if (pomoTimerRef.current) clearInterval(pomoTimerRef.current);
    };
  }, [pomoActive, pomoSession]);

  const togglePomo = () => {
    if (!pomoActive) {
      setPomoActive(true);
      triggerNotification('Pomodoro Session Initiated', 'timer');
    } else {
      setPomoActive(false);
      triggerNotification('Pomodoro Session Paused', 'timer');
    }
  };

  const resetPomo = () => {
    setPomoActive(false);
    setPomoTime(1500);
    setPomoSession('work');
    triggerNotification('Pomodoro Reset', 'timer');
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' + s : s}`;
  };

  // Chat message send logic
  const handleSendChat = (e) => {
    if (e) e.preventDefault();
    if (!inputVal.trim()) return;

    const userMsg = { id: chatMessages.length + 1, type: 'user', text: inputVal };
    setChatMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);
    triggerNotification('AI Scholar thinking...', 'ai');

    // Simulate AI response stream
    setTimeout(() => {
      setIsTyping(false);
      let replyText = "That's an interesting question about architectural styles. In classical modernism, form follows function, which is why Stripe and Apple design systems prioritize huge white spacing and clear editorial font sizes.";
      if (userMsg.text.toLowerCase().includes('dark') || userMsg.text.toLowerCase().includes('neon')) {
        replyText = "In Lumora, we deliberately avoid harsh neons and cyberpunks. Instead, our research shows that off-whites and organic stone grays reduce eye strain by 40% and project massive premium, professional authority.";
      } else if (userMsg.text.toLowerCase().includes('inter') || userMsg.text.toLowerCase().includes('font')) {
        replyText = "We selected Plus Jakarta Sans and Playfair Display serif. Playfair Display projects rich history and quiet luxury, whereas Plus Jakarta Sans has wide geometric apertures, perfect for crisp reading on mobile device screens.";
      } else if (userMsg.text.toLowerCase().includes('pomodoro') || userMsg.text.toLowerCase().includes('timer')) {
        replyText = "The Pomodoro technique promotes 25-minute deep focus sprints. In our Focus suite, starting the timer links with the Dynamic Island to isolate notifications and keep your brain in a deep, peaceful state of flow.";
      }

      setChatMessages((prev) => [...prev, {
        id: prev.length + 1,
        type: 'ai',
        text: replyText
      }]);
      triggerNotification('AI Response Received', 'ai');
    }, 1500);
  };

  // Scroll to bottom of chat
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isTyping]);

  // Video progress interval simulator
  useEffect(() => {
    let interval = null;
    if (isPlaying && selectedCourse) {
      interval = setInterval(() => {
        setVideoProgress((prev) => {
          if (prev >= 98) {
            setIsPlaying(false);
            setShowQuiz(true);
            triggerNotification('Course section complete! Take the quiz.', 'general');
            return 100;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, selectedCourse]);

  // Course Data
  const premiumCourses = [
    { 
      id: 1, 
      title: "Quiet Luxury in Modern Design", 
      instructor: "Elena Romero", 
      duration: "4h 12m", 
      lessons: 12, 
      progress: 54, 
      category: "Aesthetics", 
      bg: "var(--accent-blue-light)",
      desc: "An advanced masterclass examining Apple's editorial visual direction, Stripe's spacing systems, and Linear's layout efficiency."
    },
    { 
      id: 2, 
      title: "The Golden Ratio in Grid Systems", 
      instructor: "Marcus Aurel", 
      duration: "2h 45m", 
      lessons: 8, 
      progress: 20, 
      category: "Mathematics", 
      bg: "var(--accent-orange-light)",
      desc: "Mastering layout balance, typography sizing grids, and architectural alignment to create deeply satisfying interfaces."
    },
    { 
      id: 3, 
      title: "Organic Architecture & Comfort", 
      instructor: "Kengo Kuma Studio", 
      duration: "8h 15m", 
      lessons: 22, 
      progress: 0, 
      category: "Architecture", 
      bg: "var(--accent-green-light)",
      desc: "Drawing inspiration from Japanese micro-spacing and natural wood material tones to design calming interfaces."
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Scrollable Main Interface */}
      <div style={{ flex: 1, padding: '16px 20px' }}>
        
        {/* TAB 1: DASHBOARD HOME */}
        {activeTab === 'home' && !selectedCourse && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* Header Greeting */}
            <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--accent-blue)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  STUDENT PORTAL
                </span>
                <h2 className="serif-title" style={{ fontSize: '24px', color: 'var(--text-primary)', marginTop: '2px' }}>
                  Welcome back, Julian
                </h2>
              </div>
              <motion.div 
                whileTap={{ scale: 0.9 }}
                style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)' }}
              >
                <User size={18} color="var(--text-secondary)" />
              </motion.div>
            </div>

            {/* Streak & Dynamic Progress Dashboard Card */}
            <div className="luxury-card" style={{ padding: '16px', borderRadius: '20px', marginBottom: '20px', background: 'linear-gradient(135deg, var(--bg-card) 0%, var(--accent-blue-light) 100%)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '38px', height: '38px', borderRadius: '50%', backgroundColor: 'var(--accent-orange-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Flame size={20} color="var(--accent-orange)" style={{ animation: 'bounce 2s infinite' }} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '15px', fontWeight: 700 }}>5 Day Streak!</h4>
                    <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>You are in the top 3% this week</p>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                  <span style={{ fontSize: '18px', fontWeight: 800, color: 'var(--accent-blue)' }}>72%</span>
                  <span style={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>Daily Goal</span>
                </div>
              </div>
            </div>

            {/* Resume Learning Section */}
            <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '12px' }}>
              Continue Learning
            </h3>

            <div 
              className="luxury-card" 
              onClick={() => setSelectedCourse(premiumCourses[0])}
              style={{ padding: '16px', borderRadius: '18px', marginBottom: '24px', cursor: 'pointer' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                <div>
                  <span style={{ fontSize: '9px', background: 'var(--accent-blue-light)', color: 'var(--accent-blue)', padding: '2px 8px', borderRadius: '10px', fontWeight: 600 }}>
                    AESTHETICS
                  </span>
                  <h4 style={{ fontSize: '14px', fontWeight: 600, marginTop: '6px', color: 'var(--text-primary)' }}>
                    Quiet Luxury in Modern Design
                  </h4>
                  <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    Lesson 4: Spacing & Editorial Rhythm
                  </p>
                </div>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Play size={14} color="var(--accent-blue)" />
                </div>
              </div>
              
              {/* Progress Slider */}
              <div style={{ width: '100%', height: '4px', backgroundColor: 'var(--bg-tertiary)', borderRadius: '2px', overflow: 'hidden' }}>
                <div style={{ width: '54%', height: '100%', backgroundColor: 'var(--accent-blue)' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: 'var(--text-tertiary)', marginTop: '6px' }}>
                <span>54% Completed</span>
                <span>12m remaining</span>
              </div>
            </div>

            {/* Custom SVG Learning Heatmap (Stripe style) */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)' }}>
                  Learning Consistency
                </h3>
                <span style={{ fontSize: '11px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Calendar size={12} />
                  Last 28 Days
                </span>
              </div>
              
              <div className="luxury-card" style={{ padding: '16px', borderRadius: '18px' }}>
                {/* Heatmap Grid rendering */}
                <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
                  {heatmapData.map((week, wIdx) => (
                    <div key={wIdx} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {week.map((level, dIdx) => {
                        // Level determines shade of Sage Green
                        const colors = [
                          'var(--bg-secondary)', 
                          '#C7D4CD', 
                          '#94B0A1', 
                          '#6A8D7C', 
                          'var(--accent-green)'
                        ];
                        return (
                          <motion.div
                            key={dIdx}
                            whileHover={{ scale: 1.2 }}
                            onClick={() => triggerNotification(`Studied ${level * 15} mins on day ${dIdx + 1}, week ${wIdx + 1}`, 'general')}
                            style={{
                              width: '24px',
                              height: '24px',
                              borderRadius: '4px',
                              backgroundColor: colors[level],
                              cursor: 'pointer',
                              border: '1px solid rgba(0,0,0,0.02)'
                            }}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
                
                {/* Heatmap Legend */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '14px', fontSize: '9px', color: 'var(--text-secondary)' }}>
                  <span>Less Active</span>
                  <div style={{ display: 'flex', gap: '3px' }}>
                    {[0, 1, 2, 3, 4].map((i) => (
                      <div key={i} style={{ width: '8px', height: '8px', borderRadius: '1.5px', backgroundColor: ['var(--bg-secondary)', '#C7D4CD', '#94B0A1', '#6A8D7C', 'var(--accent-green)'][i] }} />
                    ))}
                  </div>
                  <span>High Activity</span>
                </div>
              </div>
            </div>

            {/* Smart Recommendations */}
            <div style={{ marginBottom: '16px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '10px' }}>
                AI Recommendations
              </h3>
              <div 
                className="luxury-card"
                onClick={() => triggerNotification("Added 'The Psychology of Creams' to bookmarks", 'ai')}
                style={{ padding: '12px 16px', borderRadius: '14px', display: 'flex', gap: '12px', alignItems: 'center', cursor: 'pointer' }}
              >
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--accent-orange-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Sparkles size={16} color="var(--accent-orange)" />
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontSize: '13px', fontWeight: 600 }}>Quick Read: The Psychology of Warm Cream</h4>
                  <p style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>Recommended based on your high aesthetic marks</p>
                </div>
                <ChevronRight size={14} color="var(--text-tertiary)" />
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: COURSE DISCOVERY & LIST */}
        {activeTab === 'courses' && !selectedCourse && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div style={{ marginBottom: '20px' }}>
              <span style={{ fontSize: '10px', fontWeight: 600, color: 'var(--accent-blue)', letterSpacing: '0.05em' }}>
                DISCOVER KNOWLEDGE
              </span>
              <h2 className="serif-title" style={{ fontSize: '24px', color: 'var(--text-primary)' }}>
                Masterclass Library
              </h2>
            </div>

            {/* Elegant search bar */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              padding: '10px 14px',
              borderRadius: '20px',
              marginBottom: '20px'
            }}>
              <Search size={16} color="var(--text-secondary)" />
              <input 
                type="text" 
                placeholder="Search premium curricula..." 
                style={{ border: 'none', background: 'none', width: '100%', outline: 'none', fontSize: '12px', color: 'var(--text-primary)' }}
              />
            </div>

            {/* Course cards list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {premiumCourses.map((course) => (
                <div 
                  key={course.id}
                  className="luxury-card"
                  onClick={() => {
                    setSelectedCourse(course);
                    setVideoProgress(course.progress);
                    triggerNotification(`Opened course: ${course.title}`, 'general');
                  }}
                  style={{ padding: '16px', borderRadius: '18px', cursor: 'pointer' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '8px' }}>
                    <span style={{ fontSize: '9px', background: course.bg, color: 'var(--text-primary)', padding: '2px 8px', borderRadius: '10px', fontWeight: 600 }}>
                      {course.category}
                    </span>
                    <span style={{ fontSize: '10px', color: 'var(--text-secondary)', fontWeight: 500 }}>
                      {course.lessons} lessons
                    </span>
                  </div>
                  <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px' }}>
                    {course.title}
                  </h3>
                  <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '14px' }}>
                    {course.instructor} • {course.duration}
                  </p>
                  
                  {/* Progress info */}
                  {course.progress > 0 ? (
                    <div>
                      <div style={{ width: '100%', height: '3px', backgroundColor: 'var(--bg-tertiary)', borderRadius: '1.5px', overflow: 'hidden' }}>
                        <div style={{ width: `${course.progress}%`, height: '100%', backgroundColor: 'var(--accent-blue)' }} />
                      </div>
                      <span style={{ fontSize: '9px', color: 'var(--text-tertiary)', marginTop: '4px', display: 'block' }}>
                        {course.progress}% Completed
                      </span>
                    </div>
                  ) : (
                    <span style={{ fontSize: '10px', color: 'var(--accent-blue)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      Begin Masterclass <ArrowRight size={10} />
                    </span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* DETAILED MOCK COURSE VIDEO PLAYER */}
        {selectedCourse && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            {/* Back to courses */}
            <button 
              onClick={() => setSelectedCourse(null)}
              style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '16px' }}
            >
              ← Back to portal
            </button>

            {/* Video Player Display Bezel */}
            <div style={{
              width: '100%',
              height: '180px',
              backgroundColor: '#1E1B18',
              borderRadius: '16px',
              overflow: 'hidden',
              position: 'relative',
              boxShadow: 'var(--shadow-md)',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {/* Mock Video Thumbnail / Soundwave */}
              <div style={{ position: 'absolute', width: '100%', height: '100%', background: 'linear-gradient(rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.7) 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                
                {/* Audio waves visualizer representation */}
                <div style={{ display: 'flex', gap: '4px', height: '30px', alignItems: 'center', marginBottom: '12px' }}>
                  {[1, 2, 3, 4, 5, 6, 7].map((bar) => (
                    <motion.div
                      key={bar}
                      animate={{
                        height: isPlaying ? [10, 30, 15, 30, 10][bar % 5] : 10
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 0.6 + bar * 0.1,
                        ease: 'easeInOut'
                      }}
                      style={{
                        width: '3px',
                        backgroundColor: 'var(--accent-orange)',
                        borderRadius: '2px'
                      }}
                    />
                  ))}
                </div>

                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsPlaying(!isPlaying)}
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    backgroundColor: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                    zIndex: 20
                  }}
                >
                  {isPlaying ? <Pause size={18} fill="currentColor" color="var(--text-primary)" /> : <Play size={18} style={{ marginLeft: '2px' }} fill="currentColor" color="var(--text-primary)" />}
                </motion.button>
              </div>

              {/* Progress HUD bar */}
              <div style={{
                position: 'absolute',
                bottom: '12px',
                left: '12px',
                right: '12px',
                zIndex: 20
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#FAF9F6', fontSize: '10px', marginBottom: '6px' }}>
                  <span>Lesson 4: Spacing Metrics</span>
                  <span>{formatTime(Math.round((videoProgress / 100) * 480))} / 8:00</span>
                </div>
                <div style={{ width: '100%', height: '3px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '1.5px', overflow: 'hidden' }}>
                  <div style={{ width: `${videoProgress}%`, height: '100%', backgroundColor: 'var(--accent-orange)' }} />
                </div>
              </div>
            </div>

            {/* Course details */}
            <div style={{ marginBottom: '24px' }}>
              <span style={{ fontSize: '9px', background: 'var(--accent-blue-light)', color: 'var(--accent-blue)', padding: '2px 8px', borderRadius: '10px', fontWeight: 600 }}>
                {selectedCourse.category}
              </span>
              <h2 className="serif-title" style={{ fontSize: '20px', color: 'var(--text-primary)', marginTop: '6px' }}>
                {selectedCourse.title}
              </h2>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                With {selectedCourse.instructor} • {selectedCourse.lessons} Sections
              </p>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '12px', lineHeight: '1.5' }}>
                {selectedCourse.desc}
              </p>
            </div>

            {/* Quiz overlay simulation */}
            <AnimatePresence>
              {showQuiz && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="luxury-card"
                  style={{ padding: '16px', borderRadius: '18px', border: '1px solid var(--accent-orange)' }}
                >
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '10px' }}>
                    <AlertCircle size={16} color="var(--accent-orange)" />
                    <h4 style={{ fontSize: '13px', fontWeight: 700 }}>Quick Lesson Check</h4>
                  </div>
                  <p style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '12px' }}>
                    Why does Apple design use abundant white margin space?
                  </p>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {[
                      { key: 'A', text: "It is an engineering mistake." },
                      { key: 'B', text: "To increase readability and structure visual authority." },
                      { key: 'C', text: "To load fewer images on slow networks." }
                    ].map((opt) => (
                      <button
                        key={opt.key}
                        onClick={() => setSelectedAnswer(opt.key)}
                        style={{
                          textAlign: 'left',
                          padding: '10px 12px',
                          borderRadius: '10px',
                          fontSize: '11px',
                          border: selectedAnswer === opt.key ? '1.5px solid var(--accent-blue)' : '1px solid var(--border-color)',
                          backgroundColor: selectedAnswer === opt.key ? 'var(--accent-blue-light)' : 'transparent',
                          color: 'var(--text-primary)'
                        }}
                      >
                        <strong>{opt.key}.</strong> {opt.text}
                      </button>
                    ))}
                  </div>

                  {!quizSubmitted ? (
                    <button
                      disabled={!selectedAnswer}
                      onClick={() => {
                        setQuizSubmitted(true);
                        triggerNotification(
                          selectedAnswer === 'B' ? 'Excellent! Perfect score.' : 'Incorrect, try again.',
                          'general'
                        );
                      }}
                      style={{
                        width: '100%',
                        marginTop: '12px',
                        padding: '10px',
                        borderRadius: '20px',
                        backgroundColor: selectedAnswer ? 'var(--text-primary)' : 'var(--bg-tertiary)',
                        color: 'white',
                        fontWeight: 600,
                        fontSize: '11px'
                      }}
                    >
                      Submit Answer
                    </button>
                  ) : (
                    <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <p style={{ fontSize: '11px', fontWeight: 600, color: selectedAnswer === 'B' ? 'var(--accent-green)' : 'var(--accent-orange)' }}>
                        {selectedAnswer === 'B' 
                          ? '✓ Correct! Generous padding isolates and honors focal elements.'
                          : '✗ Incorrect. Try reviewing Lesson 4 Spacing Rules.'}
                      </p>
                      <button
                        onClick={() => {
                          setShowQuiz(false);
                          setQuizSubmitted(false);
                          setSelectedAnswer(null);
                          setVideoProgress(100);
                          triggerNotification('Course progress saved!', 'general');
                        }}
                        style={{
                          width: '100%',
                          padding: '10px',
                          borderRadius: '20px',
                          backgroundColor: 'var(--accent-blue)',
                          color: 'white',
                          fontWeight: 600,
                          fontSize: '11px'
                        }}
                      >
                        Complete Lesson
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* TAB 3: AI TUTOR MOCK CHAT */}
        {activeTab === 'ai' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
          >
            <div style={{ marginBottom: '16px' }}>
              <span style={{ fontSize: '10px', fontWeight: 600, color: 'var(--accent-orange)', letterSpacing: '0.05em' }}>
                LUMORA AI
              </span>
              <h2 className="serif-title" style={{ fontSize: '24px', color: 'var(--text-primary)' }}>
                Scholar Tutor
              </h2>
            </div>

            {/* Chat Messages area */}
            <div style={{
              flex: 1,
              minHeight: '260px',
              backgroundColor: 'var(--bg-secondary)',
              borderRadius: '16px',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              overflowY: 'auto',
              border: '1px solid var(--border-color)',
              marginBottom: '12px'
            }}>
              {chatMessages.map((msg) => (
                <div 
                  key={msg.id}
                  style={{
                    alignSelf: msg.type === 'user' ? 'flex-end' : 'flex-start',
                    maxWidth: '85%',
                    backgroundColor: msg.type === 'user' ? 'var(--accent-blue)' : 'white',
                    color: msg.type === 'user' ? 'white' : 'var(--text-primary)',
                    padding: '10px 14px',
                    borderRadius: msg.type === 'user' ? '18px 18px 2px 18px' : '18px 18px 18px 2px',
                    fontSize: '11px',
                    lineHeight: '1.4',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                >
                  {msg.text}
                </div>
              ))}
              
              {isTyping && (
                <div style={{
                  alignSelf: 'flex-start',
                  backgroundColor: 'white',
                  padding: '10px 14px',
                  borderRadius: '18px 18px 18px 2px',
                  fontSize: '11px',
                  boxShadow: 'var(--shadow-sm)',
                  display: 'flex',
                  gap: '4px',
                  alignItems: 'center'
                }}>
                  <span style={{ fontSize: '10px', color: 'var(--text-tertiary)', animation: 'pulse 1s infinite' }}>AI Scholar typing...</span>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Prompts */}
            <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '8px', marginBottom: '8px' }} className="no-scrollbar">
              {[
                "Why off-whites?",
                "What is Focus Mode?",
                "Layout Spacing rules"
              ].map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setInputVal(prompt);
                    triggerNotification('Prompt preset selected', 'ai');
                  }}
                  style={{
                    whiteSpace: 'nowrap',
                    padding: '6px 12px',
                    backgroundColor: 'white',
                    border: '1px solid var(--border-color)',
                    borderRadius: '14px',
                    fontSize: '9px',
                    fontWeight: 600,
                    color: 'var(--text-secondary)'
                  }}
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Text Input area */}
            <form onSubmit={handleSendChat} style={{ display: 'flex', gap: '8px' }}>
              <input 
                type="text" 
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Ask dynamic questions..." 
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  borderRadius: '24px',
                  border: '1px solid var(--border-color)',
                  outline: 'none',
                  fontSize: '12px',
                  color: 'var(--text-primary)',
                  backgroundColor: 'white'
                }}
              />
              <button 
                type="submit"
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent-blue)',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}

        {/* TAB 4: FOCUS POMODORO TIMER */}
        {activeTab === 'focus' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            style={{ textAlign: 'center', paddingTop: '20px' }}
          >
            <div style={{ marginBottom: '24px' }}>
              <span style={{ fontSize: '10px', fontWeight: 600, color: 'var(--accent-blue)', letterSpacing: '0.05em' }}>
                DEEP FLOW WORKSPACE
              </span>
              <h2 className="serif-title" style={{ fontSize: '24px', color: 'var(--text-primary)' }}>
                Pomodoro Focus
              </h2>
            </div>

            {/* Circular Timer Visualizer (SVG) */}
            <div style={{ position: 'relative', width: '200px', height: '200px', margin: '0 auto 24px auto' }}>
              <svg width="200" height="200" viewBox="0 0 200 200">
                {/* Background Ring */}
                <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bg-secondary)" strokeWidth="6" />
                {/* Foreground countdown stroke */}
                <motion.circle 
                  cx="100" 
                  cy="100" 
                  r="90" 
                  fill="none" 
                  stroke={pomoSession === 'work' ? 'var(--accent-blue)' : 'var(--accent-green)'}
                  strokeWidth="6" 
                  strokeLinecap="round"
                  transform="rotate(-90 100 100)"
                  strokeDasharray="565"
                  animate={{
                    strokeDashoffset: 565 - (565 * (pomoTime / (pomoSession === 'work' ? 1500 : 300)))
                  }}
                  transition={{ duration: 0.5, ease: 'linear' }}
                />
              </svg>
              
              {/* Inner HUD text */}
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center'
              }}>
                <h1 style={{ fontSize: '38px', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
                  {formatTime(pomoTime)}
                </h1>
                <span style={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-secondary)', fontWeight: 700 }}>
                  {pomoSession === 'work' ? 'Deep Focus' : 'Luxury Rest'}
                </span>
              </div>
            </div>

            {/* Play/Pause controls */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '24px' }}>
              <button
                onClick={resetPomo}
                style={{
                  padding: '10px 20px',
                  borderRadius: '20px',
                  backgroundColor: 'var(--bg-secondary)',
                  color: 'var(--text-secondary)',
                  fontSize: '11px',
                  fontWeight: 600,
                  border: '1px solid var(--border-color)'
                }}
              >
                Reset
              </button>

              <button
                onClick={togglePomo}
                style={{
                  padding: '10px 24px',
                  borderRadius: '20px',
                  backgroundColor: pomoActive ? 'var(--accent-orange)' : 'var(--text-primary)',
                  color: 'white',
                  fontSize: '11px',
                  fontWeight: 600,
                  boxShadow: 'var(--shadow-sm)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                {pomoActive ? <Pause size={12} /> : <Play size={12} fill="currentColor" />}
                {pomoActive ? 'Pause' : 'Start Focus'}
              </button>
            </div>

            <p style={{ fontSize: '11px', color: 'var(--text-secondary)', maxWidth: '280px', margin: '0 auto', lineHeight: '1.4' }}>
              Starting focus activates the Dynamic Island banner to lock notifications and maximize aesthetic absorption.
            </p>
          </motion.div>
        )}

        {/* TAB 5: ACHIEVEMENTS & PATH */}
        {activeTab === 'achievements' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div style={{ marginBottom: '20px' }}>
              <span style={{ fontSize: '10px', fontWeight: 600, color: 'var(--accent-green)', letterSpacing: '0.05em' }}>
                YOUR FOOTPRINT
              </span>
              <h2 className="serif-title" style={{ fontSize: '24px', color: 'var(--text-primary)' }}>
                Milestone Portfolio
              </h2>
            </div>

            {/* Certification Card Showcase */}
            <div 
              className="luxury-card"
              onClick={() => triggerNotification('Digital Certificate signature verified.', 'general')}
              style={{
                padding: '20px',
                borderRadius: '20px',
                background: 'linear-gradient(135deg, var(--bg-card) 0%, var(--accent-orange-light) 100%)',
                textAlign: 'center',
                border: '1.5px solid rgba(199, 110, 75, 0.15)',
                marginBottom: '24px',
                cursor: 'pointer'
              }}
            >
              <Award size={36} color="var(--accent-orange)" style={{ margin: '0 auto 12px auto' }} />
              <h3 className="serif-title" style={{ fontSize: '16px', fontStyle: 'italic', color: 'var(--text-primary)' }}>
                Certified Lumora Scholar
              </h3>
              <p style={{ fontSize: '10px', color: 'var(--text-secondary)', marginTop: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Verifiable Credential #LUM-8849
              </p>
              
              <div style={{
                marginTop: '16px',
                padding: '10px',
                borderRadius: '8px',
                backgroundColor: 'rgba(255,255,255,0.7)',
                fontSize: '11px',
                color: 'var(--text-primary)'
              }}>
                Awarded to <strong>Julian Alvarez</strong> for mastery of Spacing Rhythm & Structural Architecture principles.
              </div>
            </div>

            {/* Badges Grid */}
            <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '12px' }}>
              Unlocked Badges
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
              {[
                { name: "Golden Ratio", icon: Sparkles, desc: "Aesthetic master", color: "var(--accent-orange-light)" },
                { name: "Focus Scholar", icon: Clock, desc: "Completed 5 Pomo", color: "var(--accent-blue-light)" },
                { name: "Streak Hero", icon: Flame, desc: "5 Active Days", color: "var(--accent-green-light)" }
              ].map((badge, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => triggerNotification(`Badge unlocked: ${badge.name}`, 'general')}
                  style={{
                    padding: '12px 8px',
                    borderRadius: '14px',
                    backgroundColor: badge.color,
                    border: '1px solid var(--border-color)',
                    textAlign: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <badge.icon size={20} color="var(--text-primary)" style={{ margin: '0 auto 6px auto' }} />
                  <h4 style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-primary)' }}>{badge.name}</h4>
                  <p style={{ fontSize: '8px', color: 'var(--text-secondary)', marginTop: '2px' }}>{badge.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

      </div>

      {/* MOBILE SCREEN BOTTOM NAVIGATION BAR */}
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
          { key: 'home', icon: Home, label: 'Portal' },
          { key: 'courses', icon: BookOpen, label: 'Library' },
          { key: 'ai', icon: Sparkles, label: 'Scholar' },
          { key: 'focus', icon: Clock, label: 'Focus' },
          { key: 'achievements', icon: Award, label: 'Badges' }
        ].map((tab) => {
          const isActive = activeTab === tab.key;
          const Icon = tab.icon;
          return (
            <button
              key={tab.key}
              onClick={() => {
                setActiveTab(tab.key);
                setSelectedCourse(null);
                triggerNotification(`Navigated to ${tab.label}`, 'general');
              }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                color: isActive ? 'var(--accent-blue)' : 'var(--text-tertiary)',
                position: 'relative'
              }}
            >
              <Icon size={18} style={{ strokeWidth: isActive ? 2.5 : 2 }} />
              <span style={{ fontSize: '9px', fontWeight: isActive ? 700 : 500 }}>
                {tab.label}
              </span>
              
              {isActive && (
                <motion.div
                  layoutId="activeTabIndicator"
                  style={{
                    position: 'absolute',
                    top: '-6px',
                    width: '16px',
                    height: '2.5px',
                    backgroundColor: 'var(--accent-blue)',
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
