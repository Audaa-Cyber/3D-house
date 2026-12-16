import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Volume2, VolumeX } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 38;
const framePath = (n) => `/frames/frame_${String(n).padStart(3, '0')}.jpg`;

const chapters = [
  { frame: 1, number: '01', title: 'A quiet arrival', detail: 'Architecture framed by landscape.' },
  { frame: 4, number: '02', title: 'Open by design', detail: 'A fluid connection between living and dining.' },
  { frame: 12, number: '03', title: 'Light, layered', detail: 'Warm materials meet expansive glazing.' },
  { frame: 19, number: '04', title: 'The outdoors, invited in', detail: 'A garden that becomes part of the home.' },
  { frame: 26, number: '05', title: 'A change in perspective', detail: 'Circulation, texture and quiet detail.' },
  { frame: 37, number: '06', title: 'A private retreat', detail: 'The final moments of the residence.' },
];

function App() {
  const root = useRef(null);
  const image = useRef(null);
  const progress = useRef(null);
  const [frame, setFrame] = useState(1);
  const [loaded, setLoaded] = useState(0);
  const [ready, setReady] = useState(false);
  const [muted, setMuted] = useState(true);
  const activeChapter = [...chapters].reverse().find(c => frame >= c.frame) || chapters[0];

  useEffect(() => {
    let cancelled = false;
    const images = [];
    let count = 0;
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = framePath(i);
      img.onload = img.onerror = () => {
        count += 1;
        if (!cancelled) {
          setLoaded(count);
          if (count === TOTAL_FRAMES) setReady(true);
        }
      };
      images.push(img);
    }
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!ready || !root.current || !image.current) return;
    const ctx = gsap.context(() => {
      const playhead = { value: 1 };
      gsap.to(playhead, {
        value: TOTAL_FRAMES,
        ease: 'none',
        snap: 'value',
        onUpdate: () => {
          const next = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(playhead.value)));
          if (image.current) image.current.src = framePath(next);
          setFrame(next);
          if (progress.current) progress.current.style.transform = `scaleX(${next / TOTAL_FRAMES})`;
        },
        scrollTrigger: {
          trigger: '.story',
          start: 'top top',
          end: '+=4200',
          scrub: 0.45,
          pin: '.stage',
          anticipatePin: 1,
          invalidateOnRefresh: true,
        }
      });
      gsap.utils.toArray('.chapter-copy').forEach((el) => {
        gsap.fromTo(el, { y: 24, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.6,
          scrollTrigger: { trigger: el, start: 'top 72%', end: 'bottom 42%', toggleActions: 'play reverse play reverse' }
        });
      });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  const jumpToStory = () => document.querySelector('.story')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <main ref={root}>
      <div className="topbar">
        <a className="wordmark" href="#top" aria-label="Atelier House home"><span className="mark">A</span><span>ATELIER <i>HOUSE</i></span></a>
        <div className="top-meta"><span>PRIVATE RESIDENCE</span><span className="meta-dot" /><span>ARCHITECTURAL FILM / 2026</span></div>
        <button className="sound-toggle" onClick={() => setMuted(!muted)} aria-label="Toggle sound"><span>{muted ? <VolumeX size={15}/> : <Volume2 size={15}/>}</span> SOUND {muted ? 'OFF' : 'ON'}</button>
      </div>

      <section className="hero" id="top">
        <div className="hero-grain" />
        <div className="hero-kicker"><span className="line" /> AN EXPLORATION IN SPACE & LIGHT</div>
        <div className="hero-title-wrap">
          <p className="eyebrow">A PRIVATE RESIDENCE</p>
          <h1>Space to<br/><em>slow down.</em></h1>
          <p className="hero-description">An architectural journey through considered spaces, natural textures and the art of living well.</p>
          <button className="explore-button" onClick={jumpToStory}>EXPLORE THE RESIDENCE <ArrowDown size={15}/></button>
        </div>
        <div className="hero-bottom"><span>01 — 06 / THE RESIDENCE</span><span>SCROLL TO EXPLORE <span className="scroll-line"/></span><span>9° 01' N / 38° 44' E</span></div>
      </section>

      <section className="story">
        <div className="stage">
          <div className="stage-image-wrap">
            <img ref={image} className="house-frame" src={framePath(1)} alt="Cinematic view through a modern luxury residence" />
            <div className="image-shade" />
          </div>
          <div className="stage-overlay">
            <div className="stage-label"><span>THE RESIDENCE</span><span>FRAME {String(frame).padStart(2,'0')} / {TOTAL_FRAMES}</span></div>
            <div className="stage-caption"><span className="chapter-number">{activeChapter.number}</span><div><h2>{activeChapter.title}</h2><p>{activeChapter.detail}</p></div></div>
            <div className="frame-progress"><div className="frame-progress-fill" ref={progress}/></div>
          </div>
          <div className="stage-index">SCROLL<br/>TO MOVE</div>
        </div>
        <div className="story-track">
          {chapters.map((chapter) => (
            <article className="chapter-copy" key={chapter.number}>
              <span className="chapter-kicker">CHAPTER {chapter.number} <span> / 06</span></span>
              <h2>{chapter.title}</h2><p>{chapter.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="closing">
        <div className="closing-top"><span>ATELIER HOUSE</span><span>END OF THE JOURNEY</span></div>
        <p className="closing-overline">A HOME IS MORE THAN A PLACE.</p>
        <h2>It's how<br/><em>you feel.</em></h2>
        <div className="closing-bottom"><span>ARCHITECTURE / INTERIOR / LANDSCAPE</span><a href="#top">BACK TO TOP <ArrowUpRight size={14}/></a></div>
      </section>

      {!ready && <div className="loader"><div className="loader-brand">ATELIER <i>HOUSE</i></div><div className="loader-status">PREPARING THE EXPERIENCE <span>{Math.round(loaded / TOTAL_FRAMES * 100)}%</span></div><div className="loader-bar"><i style={{width: `${loaded / TOTAL_FRAMES * 100}%`}}/></div><p>LOADING FRAME SEQUENCE · {loaded} / {TOTAL_FRAMES}</p></div>}
    </main>
  );
}

export default App;