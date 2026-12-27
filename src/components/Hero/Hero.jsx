import heroPortrait from '../../assets/hero v1 1.png';
import { useEffect, useRef } from 'react';
import { usePuzzleTransition } from '../Transition/PuzzleTransitionProvider';

function Hero() {
  const { navigate } = usePuzzleTransition();
  const heroRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;

    const handleMove = (event) => {
      if (event.pointerType !== 'mouse') return;
      if (
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        window.matchMedia('(max-width: 720px)').matches
      ) return;
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      frameRef.current = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        hero.style.setProperty('--hero-depth-x', `${x.toFixed(2)}px`);
        hero.style.setProperty('--hero-depth-y', `${y.toFixed(2)}px`);
      });
    };

    const resetMove = () => {
      hero.style.setProperty('--hero-depth-x', '0px');
      hero.style.setProperty('--hero-depth-y', '0px');
    };

    hero.addEventListener('pointermove', handleMove);
    hero.addEventListener('pointerleave', resetMove);
    return () => {
      hero.removeEventListener('pointermove', handleMove);
      hero.removeEventListener('pointerleave', resetMove);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <section ref={heroRef} className="hero page-section" aria-labelledby="hero-title">
      <div className="hero-workspace" aria-hidden="true">
        <span className="hero-grid" />
        <span className="hero-rule hero-rule--top" />
        <span className="hero-rule hero-rule--side" />
        <span className="hero-circle hero-circle--large" />
        <span className="hero-circle hero-circle--small" />
        <span className="hero-mark hero-mark--top">01 / 06</span>
        <span className="hero-mark hero-mark--right">2026</span>
        <span className="hero-mark hero-mark--bottom">TIMOTHY TU</span>
        <span className="hero-crosshair"><i /><b /></span>
      </div>
      <img className="hero-portrait" src={heroPortrait} alt="" />
      <div className="hero-content">
        <h1 id="hero-title">Trying to connect the pieces of me<br /><em>to uncover the hidden picture within</em></h1>
        <p className="hero-text">A growing collection of thoughtful projects, honest reflections, and new skills from my web development journey.</p>
        <a className="button button-dark" href="#/projects" onClick={(event) => { event.preventDefault(); navigate('projects'); }}>Explore my work <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}

export default Hero;
