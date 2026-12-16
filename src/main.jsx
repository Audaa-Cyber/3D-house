import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error('House360 application render failed:', error);
  }

  render() {
    if (this.state.failed) {
      return (
        <main style={{ minHeight: '100vh', background: '#111210', color: '#f2f0e9', padding: '12vh 10vw', fontFamily: 'Manrope, sans-serif' }}>
          <p style={{ color: '#b9b39b', letterSpacing: '.16em', fontSize: 11 }}>ATELIER HOUSE / RECOVERY MODE</p>
          <h1 style={{ fontSize: 'clamp(48px, 9vw, 110px)', fontWeight: 300, lineHeight: .95, letterSpacing: '-.07em' }}>Space to<br /><i style={{ fontFamily: 'Georgia, serif', color: '#b9b39b' }}>slow down.</i></h1>
          <p style={{ maxWidth: 420, lineHeight: 1.8, color: '#c0c0b5' }}>The interactive experience hit an unexpected error. The residence preview is still available below.</p>
          <img src="/frames/frame_001.jpg" alt="Modern residence preview" style={{ display: 'block', width: '100%', maxHeight: '62vh', objectFit: 'contain', marginTop: 40 }} />
        </main>
      );
    }
    return this.props.children;
  }
}

const root = createRoot(document.getElementById('root'));
root.render(<React.StrictMode><AppErrorBoundary><App /></AppErrorBoundary></React.StrictMode>);
