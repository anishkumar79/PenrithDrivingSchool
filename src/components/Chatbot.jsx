import React, { useState, useRef, useEffect } from 'react';

const QUICK_REPLIES = [
  'Prices & Packages',
  'Lesson Types',
  'Suburbs Covered',
  'Book a Lesson',
];

const INITIAL_MESSAGES = [
  {
    from: 'bot',
    text: "Hi! 👋 Welcome to Penrith Driving School. Ask me about lesson prices, automatic/manual cars, suburbs we cover, or how to book!",
  },
];

function getBotReply(input) {
  const q = input.toLowerCase();

  if (q.includes('price') || q.includes('cost') || q.includes('package') || q.includes('how much')) {
    return 'We offer competitive single-lesson rates and discounted multi-lesson packages for both Automatic and Manual. Visit our Prices page (/prices) or send us an enquiry in the Book section below for current package deals!';
  }
  if (q.includes('auto') || q.includes('manual') || q.includes('lesson') || q.includes('car') || q.includes('instructor')) {
    return 'We provide both Automatic and Manual driving lessons with experienced male and female instructors. Whether you are a complete beginner or preparing for your P1/P2 driving test, we tailor lessons to your pace.';
  }
  if (q.includes('suburb') || q.includes('area') || q.includes('where') || q.includes('penrith') || q.includes('location')) {
    return 'We cover Penrith, South Penrith, Cranebrook, Jordan Springs, Glenmore Park, Caddens, Kingswood, Werrington, Claremont Meadows, Emu Plains, Cambridge Park, Orchard Hills, Jamisontown, Leonay, and nearby suburbs!';
  }
  if (q.includes('book') || q.includes('schedule') || q.includes('contact') || q.includes('email') || q.includes('phone')) {
    return 'You can book a lesson right on this page using the "Book a lesson" form (#book), or email us directly at penrithdrivingschool@gmail.com.';
  }
  if (q.includes('test') || q.includes('rms') || q.includes('service nsw') || q.includes('licence') || q.includes('license')) {
    return 'Yes! We offer Service NSW / RMS driving test preparation, including mock tests, local Penrith test routes, and car hire for your test day.';
  }
  if (q.includes('hi') || q.includes('hello') || q.includes('hey')) {
    return 'Hello! How can I help you with your driving lessons in Penrith today?';
  }
  return 'Thanks for your question! For specific availability or custom requests, please fill out the "Book a lesson" form on this page or email penrithdrivingschool@gmail.com.';
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = getBotReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { from: 'user', text: trimmed },
      { from: 'bot', text: reply },
    ]);
    setInput('');
  };

  return (
    <div className="chatbot">
      {open && (
        <div className="chat-window" role="dialog" aria-label="Penrith Driving School Chat">
          <div className="chat-head">
            <div>
              <strong>Penrith Driving School</strong>
              <span>Typically replies instantly</span>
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
              placeholder="Ask about lessons, prices, areas..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" aria-label="Send message">
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="chat-fab"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close chat' : 'Open chat'}
      >
        {open ? '✕' : '💬'}
      </button>
    </div>
  );
}
