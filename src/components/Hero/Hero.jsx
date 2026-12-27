import Puzzle from '../Puzzle/Puzzle.jsx';
import { usePuzzleTransition } from '../Transition/PuzzleTransitionProvider.jsx';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import heroData from '../../data/hero.json';

function Hero() {
  const { navigate, transition } = usePuzzleTransition();
  const heroRef = useRef(null);

  useGSAP(() => {
    if (!heroRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (transition.active && transition.direction === 'reverse') {
      gsap.fromTo(heroRef.current.querySelectorAll('.about-hero-reveal'), {
        y: 6,
        opacity: 0
      }, {
        y: 0,
        opacity: 1,
        duration: 0.22,
        stagger: 0.035,
        ease: 'power2.out',
        clearProps: 'transform'
      });
      return;
    }

    gsap.fromTo(heroRef.current.querySelectorAll('.about-hero-reveal'), {
      y: 12,
      opacity: 0
    }, {
      y: 0,
      opacity: 1,
      duration: 0.42,
      stagger: 0.07,
      delay: 0.12,
      ease: 'power3.out',
      clearProps: 'transform'
    });

    gsap.fromTo(heroRef.current.querySelector('.about-hero-rule'), {
      scaleX: 0
    }, {
      scaleX: 1,
      duration: 0.5,
      delay: 0.38,
      ease: 'power3.out',
      clearProps: 'transform'
    });
  }, { scope: heroRef });

  return (
    <section className="puzzle-nav page-section" id="about" aria-labelledby="about-title">
      <div className="section-content">
        <div className="about-intro about-hero" ref={heroRef}>
          <p className="eyebrow about-hero-reveal">{heroData.descriptor}</p>
          <h1 className="about-hero-name about-hero-reveal" id="about-title">
            <span>{heroData.name.first}</span>
            <span>{heroData.name.last}.</span>
          </h1>
          <div className="section-copy">
            <p className="lead about-hero-reveal">{heroData.intro}</p>
            {heroData.currently?.length > 0 && (
              <div className="about-hero-current about-hero-reveal" aria-label="Currently">
                <p>Currently</p>
                {heroData.currently.map((item) => (
                  <div key={item.label}>
                    <span>{item.label}</span>
                    <strong>{item.text}</strong>
                  </div>
                ))}
              </div>
            )}
            <a
              className="about-hero-cta about-hero-reveal"
              href={`#/${heroData.cta.target}`}
              onClick={(event) => {
                event.preventDefault();
                navigate(heroData.cta.target);
              }}
            >
              <span className="about-hero-rule" aria-hidden="true" />
              <span>{heroData.cta.label}</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <Puzzle />
      </div>
    </section>
  );
}

export default Hero;
