import React, { useState, useRef, useEffect } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

const AI_AVATAR_SRC = '/partners/jobgen/jenny-front.webp';

const QUICK_REPLIES = [
  'Prices & packages',
  'Auto vs Manual',
  'Logbook 3-for-1',
  'Suburbs covered',
  'Book / Contact',
];

function getBotReply(input) {
  const q = input.toLowerCase();
  const { brand, contact, instructors, coreSuburbs } = SITE_CONFIG;
  const [primaryInst, secondaryInst] = instructors;

  if (q.includes('price') || q.includes('cost') || q.includes('package') || q.includes('pack') || q.includes('how much') || q.includes('tax') || q.includes('gst')) {
    return 'Sample prices (tax included):\n• Automatic: $85 (1hr) • $252 (3) • $415 (5) • $830 (10)\n• Manual: $90 (1hr) • $267 (3) • $440 (5) • $880 (10)\n• Pre-test lessons from $100 (auto) / $105 (manual). Packages are valid 6 months.';
  }
  if (q.includes('logbook') || q.includes('3-for-1') || q.includes('3 for 1') || q.includes('under 25')) {
    return 'Under the sample 3-for-1 logbook rule, every 1-hour structured lesson with a certified instructor can count as 3 logbook hours (up to 10 lesson hours = 30 logbook hours).';
  }
  if (q.includes('daniel') || q.includes('claire') || q.includes('instructor') || q.includes('female') || q.includes('male')) {
    return `• ${primaryInst.name} (${primaryInst.role}): ${primaryInst.phone}\n• ${secondaryInst.name} (${secondaryInst.role}): ${secondaryInst.phone}\n(Demo Mode: Placeholder instructor profiles shown.)`;
  }
  if (q.includes('auto') || q.includes('manual') || q.includes('lesson') || q.includes('car')) {
    return `We showcase both Automatic (${primaryInst.shortName} or ${secondaryInst.shortName}) and Manual (${primaryInst.shortName}) in dual-controlled 5-star safety rated cars. 60, 90, and 120 minute sessions are available.`;
  }
  if (q.includes('suburb') || q.includes('area') || q.includes('where') || q.includes('location') || q.includes('pickup')) {
    return `Sample coverage includes ${coreSuburbs.length} core ${brand.region} suburbs such as ${coreSuburbs.slice(0, 5).join(', ')}. Outside areas can meet at ${contact.meetingPoints}.`;
  }
  if (q.includes('hour') || q.includes('when') || q.includes('open') || q.includes('weekend') || q.includes('sunday')) {
    return `Sample hours: ${contact.hours.weekdays}, and ${contact.hours.weekends}. Lessons outside standard hours may attract a surcharge.`;
  }
  if (q.includes('test') || q.includes('licence') || q.includes('license')) {
    return 'Yes! Pre-test lessons and mock assessments are aligned with official licensing test criteria. Training car hire for test day is also featured (demo conditions apply).';
  }
  if (q.includes('book') || q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('call') || q.includes('sms')) {
    return `In Demo Mode, use the Enquiry section on the Home page to preview a booking summary, or reference ${contact.email} and ${contact.primaryPhone}.`;
  }
  if (q.includes('gift') || q.includes('voucher') || q.includes('pay')) {
    return 'Gift certificates and prepaid lesson blocks are featured in the pricing demo. No real payments are processed in Demo Mode.';
  }
  if (q.includes('hi') || q.includes('hello') || q.includes('hey')) {
    return `Hello! Welcome to the ${brand.name} demo. What would you like to explore?`;
  }
  return `Thanks for testing the demo assistant! Try asking about lesson prices, logbook hours, ${brand.region} suburbs, or use the enquiry form on the Home page.`;
}

export default function Chatbot() {
  const { brand, demoMode } = SITE_CONFIG;
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: `Hi there! I'm your ${brand.name} AI Assistant (${demoMode.badge}) — ask about sample lesson prices, automatic or manual cars, 3-for-1 logbook hours, pickup suburbs, or demo booking options.`,
    },
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing, open]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed || typing) return;
    setMessages((prev) => [...prev, { from: 'user', text: trimmed }]);
    setInput('');
    setTyping(true);
    const reply = getBotReply(trimmed);
    setTimeout(() => {
      setMessages((prev) => [...prev, { from: 'bot', text: reply }]);
      setTyping(false);
    }, 420);
  };

  return (
    <div className="chatbot">
      {open && (
        <div className="chat-window" role="dialog" aria-label={`${brand.name} AI Assistant`}>
          <div className="chat-head">
            <div className="chat-head-left">
              <span className="chat-avatar">
                <img src={AI_AVATAR_SRC} alt={`${brand.name} AI Assistant`} />
              </span>
              <div>
                <strong>{brand.name} AI</strong>
                <span className="chat-status">
                  <i className="status-dot" /> Demo assistant &bull; {brand.region}
                </span>
              </div>
            </div>
            <button
              type="button"
              className="chat-close"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          <div className="chat-body">
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.from}`}>
                {m.text}
              </div>
            ))}
            {typing && (
              <div className="chat-msg bot chat-typing" aria-label="Typing">
                <span />
                <span />
                <span />
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="chat-quick">
            {QUICK_REPLIES.map((q) => (
              <button key={q} type="button" onClick={() => sendMessage(q)}>
                {q}
              </button>
            ))}
          </div>

          <form
            className="chat-input"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
          >
            <input
              type="text"
              placeholder="Ask about prices, suburbs, logbook..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" aria-label="Send message">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </form>
        </div>
      )}

      {!open && (
        <button
          type="button"
          className="chat-callout"
          onClick={() => setOpen(true)}
          aria-label="Open AI chat assistant"
        >
          <span className="status-dot" aria-hidden="true" />
          <span className="chat-callout-title">Ask me!</span>
          <span className="chat-callout-sub">Prices &amp; Lessons</span>
        </button>
      )}

      <button
        type="button"
        className={`chat-fab ${open ? 'is-open' : 'has-avatar'}`}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close chat assistant' : 'Open AI chat assistant'}
      >
        {!open && <span className="chat-fab-ring" aria-hidden="true" />}
        {!open && <span className="chat-fab-ring ring-2" aria-hidden="true" />}
        {open ? (
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <>
            <span className="chat-fab-avatar-wrap">
              <img src={AI_AVATAR_SRC} alt="AI Receptionist Assistant" className="chat-fab-avatar" />
            </span>
            <span className="chat-fab-badge" aria-hidden="true">1</span>
          </>
        )}
      </button>
    </div>
  );
}
