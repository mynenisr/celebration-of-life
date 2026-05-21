import React, { useState, useEffect, useRef } from 'react';
import { PORTRAIT } from './images';
import './App.css';

// ─── CONSTANTS ───────────────────────────────────────────────────────────────
const ADMIN_PIN = '2605';
const STORAGE_KEY = 'vnr_memorial_tributes';
const CANDLES_KEY = 'vnr_memorial_candles';

const RELATIONSHIPS = [
  'Former Student',
  'Current Student',
  'Colleague / Teacher',
  'Family Member',
  'Friend',
  'Parent of Student',
  'Community Member',
  'Other',
];

const INITIAL_TRIBUTES = [
  {
    id: 'seed_1',
    name: 'Rajesh Nandipati',
    relationship: 'Family Member',
    message:
      "Nanna, you always said the greatest investment a person can make is in another person's education. You lived every word of that belief. We miss you beyond words, but your legacy walks with us every day.",
    date: '2026-05-20',
    candle: true,
  },
  {
    id: 'seed_2',
    name: 'A Former Student',
    relationship: 'Former Student',
    message:
      'Sir taught us that knowledge is the one thing no one can ever take from you. Every lesson he gave went far beyond the textbook — he taught us character, discipline, and the love of learning. Viswavani will never be the same without him.',
    date: '2026-05-20',
    candle: true,
  },
];

// ─── UTILITIES ────────────────────────────────────────────────────────────────
function loadTributes() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : INITIAL_TRIBUTES;
  } catch {
    return INITIAL_TRIBUTES;
  }
}
function saveTributes(t) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(t)); } catch {}
}
function loadCandles() {
  try {
    const stored = localStorage.getItem(CANDLES_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch { return []; }
}
function saveCandles(c) {
  try { localStorage.setItem(CANDLES_KEY, JSON.stringify(c)); } catch {}
}
function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

// ─── CANDLE ──────────────────────────────────────────────────────────────────
function Candle({ name, delay = 0 }) {
  return (
    <div className="candle-item" style={{ animationDelay: `${delay}s` }}>
      <div className="candle-flame-wrap">
        <div className="candle-flame" />
        <div className="candle-glow" />
      </div>
      <div className="candle-body" />
      <div className="candle-name">{name}</div>
    </div>
  );
}

// ─── TRIBUTE CARD ─────────────────────────────────────────────────────────────
function TributeCard({ tribute, isAdmin, onDelete }) {
  const initials = tribute.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  const colors = ['#C8960C', '#E8651A', '#2C5F3A', '#4A2E10', '#1A3A5C'];
  const colorIdx = tribute.id.charCodeAt(tribute.id.length - 1) % colors.length;
  return (
    <div className="tribute-card">
      {isAdmin && (
        <button className="delete-btn" onClick={() => onDelete(tribute.id)} title="Delete tribute">×</button>
      )}
      <div className="tribute-header">
        <div className="tribute-avatar" style={{ background: colors[colorIdx] }}>{initials}</div>
        <div className="tribute-meta">
          <div className="tribute-name">{tribute.name}</div>
          <div className="tribute-rel">{tribute.relationship}</div>
          <div className="tribute-date">{formatDate(tribute.date)}</div>
        </div>
        {tribute.candle && <span className="tribute-candle" title="Lit a candle">🕯️</span>}
      </div>
      <p className="tribute-message">"{tribute.message}"</p>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [tributes, setTributes] = useState(loadTributes);
  const [candles, setCandles] = useState(loadCandles);
  const [activeSection, setActiveSection] = useState('home');
  const [showForm, setShowForm] = useState(false);
  const [showCandleForm, setShowCandleForm] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPin, setAdminPin] = useState('');
  const [adminError, setAdminError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [candleSuccess, setCandleSuccess] = useState(false);
  const formRef = useRef(null);

  const [form, setForm] = useState({ name: '', relationship: '', message: '', lightCandle: false });
  const [candleForm, setCandleForm] = useState({ name: '' });
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => { saveTributes(tributes); }, [tributes]);
  useEffect(() => { saveCandles(candles); }, [candles]);

  const scrollTo = (id) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const validate = () => {
    const errors = {};
    if (!form.name.trim()) errors.name = 'Please enter your name';
    if (!form.relationship) errors.relationship = 'Please select your relationship';
    if (!form.message.trim() || form.message.trim().length < 10)
      errors.message = 'Please share at least a few words (10+ characters)';
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) { setFormErrors(errors); return; }
    const newTribute = {
      id: `t_${Date.now()}`,
      name: form.name.trim(),
      relationship: form.relationship,
      message: form.message.trim(),
      date: new Date().toISOString().split('T')[0],
      candle: form.lightCandle,
    };
    if (form.lightCandle) {
      setCandles(prev => [{ id: `c_${Date.now()}`, name: form.name.trim() }, ...prev]);
    }
    setTributes(prev => [newTribute, ...prev]);
    setForm({ name: '', relationship: '', message: '', lightCandle: false });
    setFormErrors({});
    setShowForm(false);
    setSubmitSuccess(true);
    setTimeout(() => setSubmitSuccess(false), 5000);
    scrollTo('tributes');
  };

  const handleCandleSubmit = (e) => {
    e.preventDefault();
    if (!candleForm.name.trim()) return;
    setCandles(prev => [{ id: `c_${Date.now()}`, name: candleForm.name.trim() }, ...prev]);
    setCandleForm({ name: '' });
    setShowCandleForm(false);
    setCandleSuccess(true);
    setTimeout(() => setCandleSuccess(false), 4000);
  };

  const handleAdminLogin = () => {
    if (adminPin === ADMIN_PIN) {
      setIsAdmin(true); setShowAdminLogin(false); setAdminPin(''); setAdminError('');
    } else {
      setAdminError('Incorrect PIN. Please try again.');
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Remove this tribute?')) setTributes(prev => prev.filter(t => t.id !== id));
  };

  const totalCandles = candles.length + tributes.filter(t => t.candle).length;
  const uniqueCandleNames = [
    ...new Set([
      ...candles.map(c => c.name),
      ...tributes.filter(t => t.candle).map(t => t.name),
    ]),
  ].slice(0, 24);

  return (
    <div className="app">

      {/* ── NAV ── */}
      <nav className="nav">
        <div className="nav-inner">
          <div className="nav-title" onClick={() => scrollTo('home')}>
            🪷 Sri Vayu Nandana Rao Garu
          </div>
          <div className="nav-links">
            {['home', 'story', 'tributes', 'candles'].map(s => (
              <button
                key={s}
                className={`nav-link ${activeSection === s ? 'active' : ''}`}
                onClick={() => scrollTo(s)}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
          <div className="nav-actions">
            {isAdmin ? (
              <button className="btn-admin-active" onClick={() => setIsAdmin(false)}>✓ Admin</button>
            ) : (
              <button className="btn-ghost" onClick={() => setShowAdminLogin(true)}>Admin</button>
            )}
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="home" className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <div className="hero-eyebrow">In Loving Memory</div>
          <div className="portrait-ring-wrap">
            <div className="portrait-ring r1" />
            <div className="portrait-ring r2" />
            <img className="portrait-img" src={PORTRAIT} alt="Shri. Vayu Nandana Rao Nandipati" />
            <div className="portrait-candle">🕯️</div>
          </div>
          <h1 className="hero-name">Shri. Vayu Nandana Rao Nandipati</h1>
          <div className="hero-years">May 1943 — 11th May 2026</div>
          <p className="hero-tagline">
            A passionate teacher who chose <em>purpose over privilege</em>,<br />
            and in doing so, illuminated countless lives.
          </p>
          <div className="hero-badges">
            <span className="badge">🎓 B.Tech Electrical Engineering</span>
            <span className="badge">📚 Visionary Educator</span>
            <span className="badge">🏫 Viswavani Public School</span>
            <span className="badge">❤️ Devoted Family Man</span>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-n">{tributes.length}</span>
              <span className="stat-l">Tributes Shared</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-n">{totalCandles}</span>
              <span className="stat-l">Candles Lit</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-n">Thousands</span>
              <span className="stat-l">Children Graduated Under Him</span>
            </div>
          </div>
          <div className="hero-cta">
            <button className="btn-primary" onClick={() => { setShowForm(true); scrollTo('tributes'); }}>
              🖊️ Share Your Memory
            </button>
            <button className="btn-secondary" onClick={() => scrollTo('candles')}>
              🕯️ Light a Candle
            </button>
          </div>
        </div>
        <div className="hero-scroll-hint">scroll to explore ↓</div>
      </section>

      {/* ── TOASTS ── */}
      {submitSuccess && (
        <div className="toast toast-success">
          🙏 Thank you — your tribute has been shared and will be cherished forever.
        </div>
      )}
      {candleSuccess && (
        <div className="toast toast-candle">
          🕯️ Your candle has been lit. May it guide his soul in eternal peace.
        </div>
      )}

      {/* ── STORY ── */}
      <section id="story" className="section section-light">
        <div className="container">
          <div className="section-label">His Life & Legacy</div>
          <h2 className="section-title">A Teacher Who Changed Everything</h2>
          <div className="ornament">✦ ✦ ✦</div>

          <div className="story-grid">
            <div className="story-portrait-col">
              <img className="story-portrait" src={PORTRAIT} alt="Sri Vayu Nandana Rao" />
              <div className="timeline">
                {[
                  { year: 'May 1943', text: 'Born with a mind sharp as steel and a heart warm as sunlight' },
                  { year: 'B.Tech EE', text: 'Earned a prestigious Electrical Engineering degree — one of the finest of his generation' },
                  { year: 'The Great Choice', text: 'Walked away from a high-profile engineering career to answer his true calling: teaching' },
                  { year: 'Decades of Service', text: 'Built Viswavani Public School, nurturing thousands of young minds across generations in Vijayawada' },
                  { year: '11th May 2026', text: 'Departed peacefully, leaving behind a legacy that will inspire for generations to come' },
                ].map((item, i) => (
                  <div className="tl-item" key={i}>
                    <div className="tl-dot" />
                    <div>
                      <div className="tl-year">{item.year}</div>
                      <div className="tl-text">{item.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="story-text-col">
              <p className="story-lead">
                <span className="drop-cap">S</span>ome people stand at the threshold of a comfortable,
                prestigious life — and look beyond it to ask: <em>where can I truly make a difference?</em>{' '}
                Sri Vayu Nandana Rao Nandipati was one such rare and extraordinary soul.
              </p>
              <p>
                A <strong>B.Tech graduate in Electrical Engineering</strong>, he had every door open
                to him. The path to a lucrative career was clear, the future bright. But he was drawn
                by something deeper — an unshakeable conviction that the most powerful engine for change
                in any society is not industry, but <strong>education</strong>.
              </p>
              <blockquote className="story-quote">
                "He did not simply teach subjects. He taught children how to dream, how to strive,
                and how to become better human beings."
              </blockquote>
              <p>
                With quiet courage, he traded the engineer's blueprint for the teacher's chalk. He devoted
                his life to building <strong>Viswavani Public School</strong> in Vijayawada — not merely
                a place of academic learning, but a home where young hearts were nurtured, encouraged,
                and shaped for life.
              </p>
              <p>
                Over decades of dedicated service, thousands of students passed through his care.
                They went on to become doctors, engineers, teachers, and leaders — all carrying within
                them a piece of his wisdom, his values, and his belief that every child deserves
                a brighter future. <strong>His classroom was his life's work, and his students were
                his legacy.</strong>
              </p>
              <p>
                He placed his students at the very center of his existence. His own family — who knew
                him as a devoted husband and loving father — understood and shared his sense of mission,
                standing beside him every step of the way.
              </p>
              <div className="virtue-chips">
                {['Selfless Dedication','Visionary Educator','Compassionate Heart',
                  'Community Builder','Humble Greatness','Living by Values'].map(v => (
                  <span className="chip" key={v}>{v}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRIBUTES ── */}
      <section id="tributes" className="section section-warm">
        <div className="container">
          <div className="section-label">Remembrances</div>
          <h2 className="section-title">Tributes & Memories</h2>
          <div className="ornament">✦ ✦ ✦</div>
          <p className="section-sub">
            Share a memory, a story, or a few words about what Sri Vayu Nandana Rao Garu meant to you.
            Every tribute becomes a permanent part of this living memorial.
          </p>

          {!showForm ? (
            <div className="tribute-cta-row">
              <button className="btn-primary" onClick={() => setShowForm(true)}>
                🖊️ Share Your Tribute
              </button>
              <span className="tribute-count">{tributes.length} tribute{tributes.length !== 1 ? 's' : ''} shared</span>
            </div>
          ) : (
            <form className="tribute-form" ref={formRef} onSubmit={handleSubmit}>
              <div className="form-title">Share Your Memory</div>
              <div className="form-row">
                <div className="form-group">
                  <label>Your Name *</label>
                  <input
                    type="text"
                    placeholder="e.g. Anand Kumar"
                    value={form.name}
                    onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                    className={formErrors.name ? 'error' : ''}
                  />
                  {formErrors.name && <div className="form-error">{formErrors.name}</div>}
                </div>
                <div className="form-group">
                  <label>Your Relationship *</label>
                  <select
                    value={form.relationship}
                    onChange={e => setForm(p => ({ ...p, relationship: e.target.value }))}
                    className={formErrors.relationship ? 'error' : ''}
                  >
                    <option value="">— Select —</option>
                    {RELATIONSHIPS.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                  {formErrors.relationship && <div className="form-error">{formErrors.relationship}</div>}
                </div>
              </div>
              <div className="form-group">
                <label>Your Memory or Message *</label>
                <textarea
                  rows={5}
                  placeholder="Share a memory, a story, how he influenced your life, or simply your heartfelt words..."
                  value={form.message}
                  onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                  className={formErrors.message ? 'error' : ''}
                />
                {formErrors.message && <div className="form-error">{formErrors.message}</div>}
                <div className="char-count">{form.message.length} characters</div>
              </div>
              <label className="candle-check">
                <input
                  type="checkbox"
                  checked={form.lightCandle}
                  onChange={e => setForm(p => ({ ...p, lightCandle: e.target.checked }))}
                />
                <span>🕯️ Also light a virtual candle in his memory</span>
              </label>
              <div className="form-actions">
                <button type="submit" className="btn-primary">Submit Tribute 🙏</button>
                <button type="button" className="btn-ghost" onClick={() => { setShowForm(false); setFormErrors({}); }}>
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="tributes-list">
            {tributes.map(t => (
              <TributeCard key={t.id} tribute={t} isAdmin={isAdmin} onDelete={handleDelete} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CANDLES ── */}
      <section id="candles" className="section section-dark">
        <div className="container">
          <div className="section-label" style={{ color: 'rgba(212,160,23,0.7)' }}>Eternal Light</div>
          <h2 className="section-title" style={{ color: '#FDF6EC' }}>Virtual Candles</h2>
          <div className="ornament" style={{ color: '#C8960C' }}>✦ ✦ ✦</div>
          <p className="section-sub" style={{ color: 'rgba(253,246,236,0.7)' }}>
            Light a candle to honour his memory. Each flame represents a heart that he touched.
          </p>

          <div className="candles-total">
            <span className="candles-count">{totalCandles}</span>
            <span className="candles-label">candles lit in his memory</span>
          </div>

          {!showCandleForm ? (
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <button className="btn-candle" onClick={() => setShowCandleForm(true)}>
                🕯️ Light a Candle
              </button>
            </div>
          ) : (
            <form className="candle-form" onSubmit={handleCandleSubmit}>
              <input
                type="text"
                placeholder="Your name"
                value={candleForm.name}
                onChange={e => setCandleForm({ name: e.target.value })}
                required
              />
              <button type="submit" className="btn-candle-small">Light 🕯️</button>
              <button type="button" className="btn-ghost-sm" onClick={() => setShowCandleForm(false)}>✕</button>
            </form>
          )}

          <div className="candles-display">
            {uniqueCandleNames.length === 0 && (
              <div style={{ color: 'rgba(253,246,236,0.5)', textAlign: 'center', paddingTop: '20px' }}>
                Be the first to light a candle 🕯️
              </div>
            )}
            {uniqueCandleNames.map((name, i) => (
              <Candle key={i} name={name} delay={i * 0.15} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="footer-om">OM SHANTI ✦ ॐ शान्ति</div>
        <p><em>"The influence of a great teacher can never be erased."</em></p>
        <p style={{ marginTop: '8px', opacity: 0.5 }}>
          In loving memory of Shri. Vayu Nandana Rao Nandipati Garu · May 1943 – 11th May 2026
        </p>
        {!isAdmin && (
          <button className="footer-admin-link" onClick={() => setShowAdminLogin(true)}>
            Family Admin
          </button>
        )}
      </footer>

      {/* ── ADMIN LOGIN ── */}
      {showAdminLogin && (
        <div className="modal-overlay" onClick={() => { setShowAdminLogin(false); setAdminPin(''); setAdminError(''); }}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => { setShowAdminLogin(false); setAdminPin(''); setAdminError(''); }}>×</button>
            <div className="modal-title">Family Admin Access</div>
            <p className="modal-sub">Enter the admin PIN to manage tributes</p>
            <input
              type="password"
              className="pin-input"
              placeholder="Enter PIN"
              value={adminPin}
              onChange={e => setAdminPin(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleAdminLogin()}
              autoFocus
            />
            {adminError && <div className="form-error" style={{ textAlign: 'center', marginBottom: '12px' }}>{adminError}</div>}
            <button className="btn-primary" style={{ width: '100%' }} onClick={handleAdminLogin}>
              Enter
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
