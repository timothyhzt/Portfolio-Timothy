import { useLayoutEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import gsap from 'gsap';
import { puzzlePieces } from '../Puzzle/puzzleData';

function SectionSwapTransition({ currentSection, destinationSection, onNavigate, onComplete }) {
  const stageRef = useRef(null);
  const pieceRef = useRef(null);
  const frontFaceRef = useRef(null);
  const backFaceRef = useRef(null);
  const timelineRef = useRef(null);

  useLayoutEffect(() => {
    if (!stageRef.current || !pieceRef.current) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const currentPiece = puzzlePieces.find((piece) => piece.id === currentSection);
    const destinationPiece = puzzlePieces.find((piece) => piece.id === destinationSection);
    if (!currentPiece || !destinationPiece) {
      onNavigate();
      onComplete();
      return undefined;
    }

    [currentPiece.image, destinationPiece.image].forEach((source) => {
      const image = new Image();
      image.src = source;
    });

    gsap.set(stageRef.current, { opacity: 1, visibility: 'visible' });
    gsap.set(frontFaceRef.current, { autoAlpha: 1 });
    gsap.set(backFaceRef.current, { autoAlpha: 1 });
    gsap.set(pieceRef.current, {
      transformPerspective: 1200,
      transformOrigin: '50% 50%',
      rotationY: 0,
      scale: 1,
      opacity: 1,
      force3D: true
    });

    if (reducedMotion) {
      timelineRef.current = gsap.timeline({
        onComplete: () => {
          onComplete();
        }
      });
      timelineRef.current
        .to(pieceRef.current, {
          opacity: 0,
          duration: 0.12,
          ease: 'power2.out'
        })
        .call(() => {
          gsap.set(frontFaceRef.current, { autoAlpha: 0, zIndex: 1 });
          gsap.set(backFaceRef.current, { autoAlpha: 1, zIndex: 2 });
          gsap.set(pieceRef.current, { rotationY: 0 });
        })
        .call(onNavigate)
        .to(pieceRef.current, {
          opacity: 1,
          duration: 0.12,
          ease: 'power2.out'
        })
        .to(pieceRef.current, {
          opacity: 0,
          duration: 0.12,
          ease: 'power2.in'
        });
    } else {
      timelineRef.current = gsap.timeline({
        onComplete: () => {
          onComplete();
        }
      });
      timelineRef.current
        .addLabel('approach')
        .to(pieceRef.current, {
          scale: 1.38,
          y: -8,
          duration: 0.34,
          ease: 'power2.out',
          force3D: true
        }, 'approach')
        .to(pieceRef.current, {
          rotationY: 90,
          duration: 0.26,
          ease: 'power2.inOut',
          force3D: true
        }, 'approach+=0.08')
        .call(() => {
          gsap.set(frontFaceRef.current, { autoAlpha: 0, zIndex: 1 });
          gsap.set(backFaceRef.current, { autoAlpha: 1, zIndex: 2 });
          gsap.set(pieceRef.current, { rotationY: -90 });
        }, null, 'approach+=0.34')
        .to(pieceRef.current, {
          rotationY: 0,
          duration: 0.26,
          ease: 'power2.inOut',
          force3D: true
        }, 'approach+=0.34')
        .addLabel('navigate', 'approach+=0.54')
        .call(onNavigate, null, 'navigate')
        .to(pieceRef.current, {
          scale: 0.96,
          y: 10,
          opacity: 0,
          duration: 0.28,
          ease: 'power2.in',
          force3D: true
        }, 'navigate+=0.12');
    }

    return () => {
      timelineRef.current?.kill();
      timelineRef.current = null;
    };
  }, [currentSection, destinationSection, onNavigate, onComplete]);

  const currentPiece = puzzlePieces.find((piece) => piece.id === currentSection);
  const destinationPiece = puzzlePieces.find((piece) => piece.id === destinationSection);

  return (
    <div className="puzzle-swap-stage" ref={stageRef} aria-hidden="true">
      <div className="puzzle-swap-piece" ref={pieceRef}>
        <div className="puzzle-swap-face puzzle-swap-face--front" ref={frontFaceRef}>
          {currentPiece && <img src={currentPiece.image} alt="" />}
        </div>
        <div className="puzzle-swap-face puzzle-swap-face--back" ref={backFaceRef}>
          {destinationPiece && <img src={destinationPiece.image} alt="" />}
        </div>
      </div>
    </div>
  );
}

SectionSwapTransition.propTypes = {
  currentSection: PropTypes.string.isRequired,
  destinationSection: PropTypes.string.isRequired,
  onNavigate: PropTypes.func.isRequired,
  onComplete: PropTypes.func.isRequired
};

export default SectionSwapTransition;
