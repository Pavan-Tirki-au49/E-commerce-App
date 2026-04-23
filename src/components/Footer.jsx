import React from 'react';
import { Github, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: 'var(--card-bg)',
      borderTop: '1px solid var(--border-color)',
      padding: '3rem 1rem 1.5rem',
      marginTop: 'auto'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1.5rem'
      }}>
        <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-muted)' }}>
          <a href="#" style={{ transition: 'var(--transition)' }} className="social-link"><Github /></a>
          <a href="#" style={{ transition: 'var(--transition)' }} className="social-link"><Twitter /></a>
          <a href="#" style={{ transition: 'var(--transition)' }} className="social-link"><Linkedin /></a>
          <a href="#" style={{ transition: 'var(--transition)' }} className="social-link"><Instagram /></a>
        </div>
        
        <p style={{
          color: 'var(--text-muted)',
          textAlign: 'center',
          fontSize: '0.875rem'
        }}>
          © 2026 Pavan Tirki. All rights reserved.
        </p>
      </div>
      <style>
        {`
          .social-link:hover { color: var(--primary-color) !important; transform: translateY(-2px); }
        `}
      </style>
    </footer>
  );
};

export default Footer;
