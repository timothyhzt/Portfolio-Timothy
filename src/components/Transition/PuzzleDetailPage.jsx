import PropTypes from 'prop-types';
import { usePuzzleTransition } from './PuzzleTransitionProvider';

const detailOrder = ['background', 'passions', 'skills', 'process', 'projects', 'contact'];

function PuzzleDetailPage({ pieceId, eyebrow, title, intro, tone = 'cream', children }) {
  const { route, transition, startReverse } = usePuzzleTransition();

  return (
    <section
      className={`puzzle-detail page-section puzzle-detail--${tone}`}
      id={pieceId}
      aria-labelledby={`${pieceId}-title`}
    >
      <div className="section-content puzzle-detail__content">
        <div className="puzzle-detail__utility">
          <button
            type="button"
            className="about-hub-return"
            onClick={() => {
              if (transition.active) return;
              const image = document.querySelector('.dedicated-piece-anchor img');
              startReverse(route, image);
            }}
            disabled={transition.active}
          >
            <span aria-hidden="true">↖</span>
            <span>About</span>
          </button>
        </div>
        <header className="puzzle-detail__header">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={`${pieceId}-title`}>{title}</h2>
          {intro && <p className="puzzle-detail__intro">{intro}</p>}
        </header>

        <div className="puzzle-detail__body">{children}</div>
      </div>
    </section>
  );
}

PuzzleDetailPage.propTypes = {
  pieceId: PropTypes.oneOf(detailOrder).isRequired,
  eyebrow: PropTypes.string.isRequired,
  title: PropTypes.node.isRequired,
  intro: PropTypes.string,
  tone: PropTypes.string,
  children: PropTypes.node.isRequired
};

export default PuzzleDetailPage;
