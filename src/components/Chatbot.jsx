import React, { useState, useRef, useEffect } from 'react';
import { EMAIL_ADDRESS } from '../data/schoolData';

const AI_AVATAR_SRC = '/partners/jobgen/jenny-front.webp';

const QUICK_REPLIES = [
  'Prices & packages',
  'Auto vs Manual',
  'Logbook 3-for-1',
  'Suburbs covered',
  'Book / Contact',
];

const INITIAL_MESSAGES = [
  {
    from: 'bot',
    text: 'Hi there. Welcome to Penrith Driving School — ask about lesson prices, automatic or manual cars, 3-for-1 logbook hours, pickup suburbs, or how to contact Geoff and Marina.',
  },
];

function getBotReply(input) {
  const q = input.toLowerCase();

  if (q.includes('price') || q.includes('cost') || q.includes('package') || q.includes('pack') || q.includes('how much') || q.includes('gst')) {
    return 'All prices include GST:\n• Automatic: $85 (1hr) • $252 (3) • $415 (5) • $830 (10)\n• Manual: $90 (1hr) • $267 (3) • $440 (5) • $880 (10)\n• Pre-test lessons from $100 (auto) / $105 (manual). Packages are valid 6 months.';
  }
  if (q.includes('logbook') || q.includes('3-for-1') || q.includes('3 for 1') || q.includes('under 25')) {
    return 'If you are under 25, every 1-hour structured lesson counts as 3 hours in your NSW learner logbook (up to 10 lesson hours = 30 logbook hours). Conditions apply!';
  }
  if (q.includes('geoff') || q.includes('marina') || q.includes('instructor') || q.includes('female') || q.includes('male')) {
    return '• Geoff (Auto & Manual, licensed mechanic): 0426 446 955\n• Marina (Automatic, 36 yrs licence): 0433 377 173\nTip: Texting works best between lessons!';
  }
  if (q.includes('auto') || q.includes('manual') || q.includes('lesson') || q.includes('car')) {
    return 'We teach both Automatic (Geoff or Marina) and Manual (Geoff) in modern dual-controlled 5-star safety rated cars. 60, 90, and 120 minute sessions are available.';
  }
  if (q.includes('suburb') || q.includes('area') || q.includes('where') || q.includes('penrith') || q.includes('location') || q.includes('pickup')) {
    return 'We cover 22 core suburbs including Penrith, South Penrith, Glenmore Park, Jordan Springs, Cranebrook, Emu Plains, Kingswood, Caddens, and Werrington. Outside areas can meet at Penrith Station or Jamison Park.';
  }
  if (q.includes('hour') || q.includes('when') || q.includes('open') || q.includes('weekend') || q.includes('sunday')) {
    return 'Lessons run Mon–Fri 7 am to 6 pm, and weekends 7 am to 1 pm. Outside these hours may attract a surcharge.';
  }
  if (q.includes('test') || q.includes('rms') || q.includes('service nsw') || q.includes('licence') || q.includes('license')) {
    return 'Yes! We run pre-test lessons and mock assessments built on Transport for NSW criteria. Dual-controlled car hire for test day may be available (conditions apply).';
  }
  if (q.includes('book') || q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('call') || q.includes('sms')) {
    return `You can submit an enquiry in the Book section on our Home page, email ${EMAIL_ADDRESS}, or text Geoff (0426 446 955) / Marina (0433 377 173).`;
  }
  if (q.includes('gift') || q.includes('voucher') || q.includes('pay') || q.includes('paypal')) {
    return 'Yes, gift certificates are available! Lessons are prepaid. Bank transfer, EFTPOS, or card over the phone avoid extra fees (PayPal attracts processing fees).';
  }
  if (q.includes('hi') || q.includes('hello') || q.includes('hey') || q.includes('gday')) {
    return 'Hello! What would you like to know about driving lessons in Penrith?';
  }
  return `Thanks for asking! For exact availability or custom bookings, text Geoff (0426 446 955), Marina (0433 377 173), or email ${EMAIL_ADDRESS}.`;
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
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
        <div className="chat-window" role="dialog" aria-label="Penrith Driving School Chat">
          <div className="chat-head">
            <div className="chat-head-left">
              <span className="chat-avatar">
                <img src={AI_AVATAR_SRC} alt="Penrith Driving School AI Assistant" />
              </span>
              <div>
                <strong>Penrith Driving School AI</strong>
                <span className="chat-status">
                  <i className="status-dot" /> Quick answers &bull; Penrith NSW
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
