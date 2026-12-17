import React, { useEffect, useState } from 'react';

const NOTICE_VERSION = 'jobgen_notice_v1';

export default function CopyrightPopup() {
  const [status, setStatus] = useState(() => {
    return sessionStorage.getItem(NOTICE_VERSION) === 'accepted' ? 'accepted' : 'pending';
  });

  useEffect(() => {
    if (status !== 'accepted') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    const blockEscape = (e) => {
      if (status !== 'accepted' && e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    window.addEventListener('keydown', blockEscape, true);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', blockEscape, true);
    };
  }, [status]);

  if (status === 'accepted') return null;

  const handleAccept = () => {
    sessionStorage.setItem(NOTICE_VERSION, 'accepted');
    setStatus('accepted');
  };

  const handleDecline = () => {
    setStatus('declined');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="jg-notice-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        background: 'rgba(15, 23, 42, 0.72)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '480px',
          maxHeight: '92vh',
          overflowY: 'auto',
          background: '#fafaf9',
          color: '#1c1917',
          borderRadius: '20px',
          border: '1px solid #e7e5e4',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.25)',
          padding: '32px 28px 24px',
          textAlign: 'center',
          fontFamily: '"DM Sans", system-ui, sans-serif',
        }}
      >
        {/* 1. Official JobGen.ai Logo */}
        <div style={{ marginBottom: '18px' }}>
          <img
            src="https://jobgen.ai/favicon.ico"
            alt="JobGen.ai"
            style={{
              height: '38px',
              width: 'auto',
              display: 'inline-block',
              objectFit: 'contain',
            }}
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        </div>

        {status === 'declined' ? (
          <>
            <h2
              id="jg-notice-title"
              style={{
                fontFamily: 'Georgia, serif',
                fontSize: '1.5rem',
                fontWeight: 700,
                color: '#111827',
                marginBottom: '12px',
              }}
            >
              Access Denied
            </h2>
            <p style={{ fontSize: '0.94rem', color: '#4b5563', lineHeight: 1.6, marginBottom: '22px' }}>
              You must accept the Copyright Notice to access this website.
            </p>
            <button
              type="button"
              onClick={() => setStatus('pending')}
              style={{
                width: '100%',
                height: '44px',
                borderRadius: '999px',
                background: '#111111',
                color: '#ffffff',
                fontWeight: 600,
                fontSize: '0.92rem',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              Review Notice
            </button>
          </>
        ) : (
          <>
            {/* 2. Main Heading */}
            <h2
              id="jg-notice-title"
              style={{
                fontFamily: 'Georgia, serif',
                fontSize: '1.6rem',
                fontWeight: 700,
                color: '#111827',
                marginBottom: '6px',
                textTransform: 'none',
              }}
            >
              Copyright Notice
            </h2>

            {/* 3. Copyright Line (Once) */}
            <p
              style={{
                fontSize: '0.88rem',
                fontWeight: 600,
                color: '#374151',
                marginBottom: '18px',
              }}
            >
              © JobGen.ai. All rights reserved.
            </p>

            {/* 4-6. Description */}
            <div
              style={{
                fontSize: '0.9rem',
                lineHeight: 1.6,
                color: '#4b5563',
                maxWidth: '400px',
                margin: '0 auto 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <p>This website is provided for demonstration and preview purposes only.</p>
              <p>
                Unauthorized copying, reproduction, distribution or reuse of protected designs,
                content, source code or other materials without proper permission is prohibited.
              </p>
              <p style={{ color: '#1f2937', fontWeight: 500 }}>
                Please accept this notice to continue accessing the website.
              </p>
            </div>

            {/* 7. Equal Buttons */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px',
                marginBottom: '22px',
              }}
            >
              <button
                type="button"
                onClick={handleAccept}
                style={{
                  height: '44px',
                  borderRadius: '999px',
                  background: '#111111',
                  color: '#ffffff',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  border: '1px solid #111111',
                  cursor: 'pointer',
                }}
              >
                OK / Accept
              </button>
              <button
                type="button"
                onClick={handleDecline}
                style={{
                  height: '44px',
                  borderRadius: '999px',
                  background: '#ffffff',
                  color: '#1f2937',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  border: '1px solid #d1d5db',
                  cursor: 'pointer',
                }}
              >
                Decline / Exit
              </button>
            </div>
          </>
        )}

        {/* 8-9. Subtle Divider & Footer */}
        <div
          style={{
            borderTop: '1px solid #e5e7eb',
            paddingTop: '14px',
            fontSize: '0.78rem',
            color: '#6b7280',
          }}
        >
          Powered by JobGen.ai
        </div>
      </div>
    </div>
  );
}
