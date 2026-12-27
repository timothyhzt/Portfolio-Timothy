import PropTypes from 'prop-types';

const detailOrder = ['background', 'passions', 'skills', 'process', 'projects', 'contact'];

function PuzzleDetailPage({ pieceId, eyebrow, title, intro, tone = 'cream', children }) {
  return (
    <section
      className={`puzzle-detail page-section puzzle-detail--${tone}`}
      id={pieceId}
      aria-labelledby={`${pieceId}-title`}
    >
      <div className="section-content puzzle-detail__content">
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
