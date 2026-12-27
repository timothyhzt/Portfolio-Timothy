import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import about from '../../data/background';
import PuzzleDetailPage from '../Transition/PuzzleDetailPage';

function About() {
  const aboutRef = useRef(null);

  useGSAP(() => {
    if (!aboutRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.fromTo(aboutRef.current.querySelectorAll('[data-about-reveal]'), {
      y: 8,
      opacity: 0
    }, {
      y: 0,
      opacity: 1,
      duration: 0.42,
      stagger: 0.055,
      ease: 'power3.out',
      clearProps: 'transform'
    });
  }, { scope: aboutRef });

  return (
    <PuzzleDetailPage
      pieceId="background"
      eyebrow={about.intro.eyebrow}
      title={about.intro.heading}
      intro={about.intro.body}
      tone="sand"
    >
      <div className="about-personal" ref={aboutRef}>
        {about.pieces?.length > 0 && (
          <section className="about-pieces" aria-labelledby="about-pieces-title">
            <p className="eyebrow" id="about-pieces-title" data-about-reveal>Pieces of Me</p>
            <div className="about-pieces__grid">
              {about.pieces.map((piece) => (
                <article className="about-piece" key={piece.id} data-about-reveal>
                  <h3>{piece.title}</h3>
                  {piece.description && <p>{piece.description}</p>}
                </article>
              ))}
            </div>
          </section>
        )}

        {about.currently?.length > 0 && (
          <section className="about-current" aria-labelledby="about-current-title">
            <p className="eyebrow" id="about-current-title" data-about-reveal>Currently</p>
            <dl className="about-current__list">
              {about.currently.map((item) => (
                <div key={item.id || item.label} data-about-reveal>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </div>
    </PuzzleDetailPage>
  );
}

export default About;
