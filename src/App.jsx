import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, MoveUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);
const TOTAL_FRAMES = 38;
const framePath = (n) => '/frames/frame_' + String(n).padStart(3, '0') + '.jpg';
const chapters = [
  { frame: 1, number: '01', title: 'A quiet arrival', detail: 'Architecture framed by landscape.', kicker: 'THE APPROACH' },
  { frame: 4, number: '02', title: 'Open by design', detail: 'A fluid connection between living and dining.', kicker: 'LIVING SPACES' },
  { frame: 12, number: '03', title: 'Light, layered', detail: 'Warm materials meet expansive glazing.', kicker: 'MATERIAL & LIGHT' },
  { frame: 19, number: '04', title: 'The outdoors, invited in', detail: 'A garden that becomes part of the home.', kicker: 'INDOOR / OUTDOOR' },
  { frame: 26, number: '05', title: 'A change in perspective', detail: 'Circulation, texture and quiet detail.', kicker: 'THE DETAILS' },
  { frame: 37, number: '06', title: 'A private retreat', detail: 'The final moments of the residence.', kicker: 'A PLACE TO UNWIND' },
];

export default function App() {
  const frameImage = useRef(null);
  const progress = useRef(null);
  const frameLabel = useRef(null);
  const chapterNumber = useRef(null);
  const chapterTitle = useRef(null);
  const chapterDetail = useRef(null);
  const [imageReady, setImageReady] = useState(false);

  useEffect(() => {
    const first = frameImage.current;
    if (!first) return undefined;
    const onFirstLoad = () => setImageReady(true);
    if (first.complete && first.naturalWidth > 0) setImageReady(true);
    else first.addEventListener('load', onFirstLoad, { once: true });

    const cache = [];
    for (let i = 2; i <= TOTAL_FRAMES; i += 1) {
      const img = new Image();
      img.src = framePath(i);
      cache.push(img);
    }

    const ctx = gsap.context(() => {
      const playhead = { frame: 1 };
      gsap.to(playhead, {
        frame: TOTAL_FRAMES,
        ease: 'none',
        onUpdate: () => {
          const current = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(playhead.frame)));
          if (frameImage.current) frameImage.current.src = framePath(current);
          if (frameLabel.current) frameLabel.current.textContent = 'FRAME ' + String(current).padStart(2, '0') + ' / ' + TOTAL_FRAMES;
          if (progress.current) progress.current.style.transform = 'scaleX(' + current / TOTAL_FRAMES + ')';
          const chapter = [...chapters].reverse().find((item) => current >= item.frame) || chapters[0];
          if (chapterNumber.current) chapterNumber.current.textContent = chapter.number;
          if (chapterTitle.current) chapterTitle.current.textContent = chapter.title;
          if (chapterDetail.current) chapterDetail.current.textContent = chapter.detail;
        },
        scrollTrigger: {
          trigger: '.walkthrough',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.35,
          invalidateOnRefresh: true,
        },
      });
      gsap.fromTo('.hero-copy > *', { y: 28, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.1, ease: 'power3.out',
      });
      gsap.utils.toArray('.editorial-reveal').forEach((element) => {
        gsap.fromTo(element, { y: 35, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.85, ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 82%', toggleActions: 'play none none reverse' },
        });
      });
    });

    ScrollTrigger.refresh();
    return () => {
      first.removeEventListener('load', onFirstLoad);
      ctx.revert();
      cache.forEach((img) => { img.onload = null; img.onerror = null; });
    };
  }, []);

  const goToWalkthrough = () => document.querySelector('.walkthrough')?.scrollIntoView({ behavior: 'smooth' });
  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="Atelier House home"><span className="mark">A</span><span>ATELIER <i>HOUSE</i></span></a>
        <div className="top-meta"><span>PRIVATE RESIDENCE</span><span className="meta-dot" /><span>ARCHITECTURAL JOURNAL / 001</span></div>
        <a className="header-link" href="#enquire">ENQUIRE <MoveUpRight size={13}/></a>
      </header>
      <section className="hero" id="top">
        <div className="hero-glow" /><div className="hero-grain" />
        <div className="hero-copy">
          <p className="hero-kicker"><span className="line" /> AN EXPLORATION IN SPACE & LIGHT</p>
          <p className="eyebrow">A PRIVATE RESIDENCE · ADDIS ABABA</p>
          <h1>Space to<br/><em>slow down.</em></h1>
          <p className="hero-description">A considered home shaped by light, landscape and the quiet beauty of everyday living.</p>
          <button className="explore-button" onClick={goToWalkthrough}>EXPLORE THE RESIDENCE <ArrowDown size={15}/></button>
        </div>
        <div className="hero-index"><span>01 — 06</span><span>THE RESIDENCE</span></div>
        <div className="hero-bottom"><span>ARCHITECTURE / INTERIOR / LANDSCAPE</span><span>SCROLL TO DISCOVER <i /></span><span>9° 01' N / 38° 44' E</span></div>
      </section>
      <section className="walkthrough" aria-label="Scroll-controlled architectural walkthrough">
        <div className="walkthrough-stage">
          <div className="stage-image-wrap">
            <img ref={frameImage} className="house-frame" src={framePath(1)} alt="Cinematic architectural view of the residence" onLoad={() => setImageReady(true)} />
            <div className="image-shade" />
          </div>
          <div className="stage-topline"><span>THE RESIDENCE / A VISUAL STUDY</span><span ref={frameLabel}>FRAME 01 / 38</span></div>
          <div className="stage-caption"><span className="chapter-number" ref={chapterNumber}>01</span><div><span className="chapter-kicker">A STUDY IN FORM</span><h2 ref={chapterTitle}>A quiet arrival</h2><p ref={chapterDetail}>Architecture framed by landscape.</p></div></div>
          <div className="stage-progress"><span ref={progress} /></div>
          <div className="stage-side-note">SCROLL TO MOVE THROUGH THE HOME</div>
          {!imageReady && <div className="image-loading">LOADING THE RESIDENCE <span>01 / 38</span></div>}
        </div>
      </section>
      <section className="chapter-index-section">
        <div className="section-heading editorial-reveal"><p className="eyebrow">A WALK THROUGH THE DETAILS</p><h2>Every space has<br/><em>a point of view.</em></h2></div>
        <div className="chapter-grid">
          {chapters.map((chapter) => <article className="chapter-card editorial-reveal" key={chapter.number}>
            <span>{chapter.number} <i>/ 06</i></span><p>{chapter.kicker}</p><h3>{chapter.title}</h3><small>{chapter.detail}</small>
          </article>)}
        </div>
      </section>
      <section className="closing" id="enquire">
        <div className="closing-top"><span>ATELIER HOUSE</span><span>END OF THE JOURNEY</span></div>
        <p className="closing-overline">A HOME IS MORE THAN A PLACE.</p>
        <h2>It's how<br/><em>you feel.</em></h2>
        <div className="closing-bottom"><span>ARCHITECTURE / INTERIOR / LANDSCAPE</span><a href="#top">BACK TO TOP <ArrowUpRight size={14}/></a></div>
      </section>
    </main>
  );
}
