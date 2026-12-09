import { useRef } from 'react';
import PropTypes from 'prop-types';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import background from '../../data/background';
import projects from '../../data/projects';
import PuzzleDetailPage from '../Transition/PuzzleDetailPage';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const hasText = (value) => (
  typeof value === 'string' &&
  value.trim().length > 0 &&
  !/^TODO\b/i.test(value.trim())
);

const getProjectIds = (stop) => (
  stop.relatedProjects || (stop.relatedProject ? [stop.relatedProject] : [])
);

function RelatedProjects({ ids }) {
  const relatedProjects = ids
    .map((id) => projects.find((project) => project.id === id))
    .filter(Boolean);

  if (relatedProjects.length === 0) return null;

  return (
    <div className="journey-project-links" data-journey-reveal>
      {relatedProjects.map((project) => (
        <a key={project.id} href={`#/projects/${encodeURIComponent(project.id)}`}>
          <span>{project.title}</span>
          <span className="journey-project-links__action">View project <span aria-hidden="true">↗</span></span>
        </a>
      ))}
    </div>
  );
}

RelatedProjects.propTypes = {
  ids: PropTypes.arrayOf(PropTypes.string).isRequired
};

function JourneyArtifact({ image, imageAlt, caption, title }) {
  if (!hasText(image)) return null;

  return (
    <figure className="journey-artifact" data-journey-reveal>
      <img
        src={image}
        alt={hasText(imageAlt) ? imageAlt : `Artifact related to ${title}`}
        loading="lazy"
      />
      {hasText(caption) && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

JourneyArtifact.propTypes = {
  image: PropTypes.string,
  imageAlt: PropTypes.string,
  caption: PropTypes.string,
  title: PropTypes.string.isRequired
};

function JourneyInsights({ item, kind }) {
  const insightsByKind = {
    past: [
      { label: 'Why it mattered', text: item.significance },
      { label: 'What changed', text: item.growth }
    ],
    present: [
      { label: 'How I approach development', text: item.approach }
    ],
    future: [
      { label: 'What I want to improve', text: item.growth },
      { label: 'Areas of interest', text: item.areasOfInterest },
      { label: 'Opportunities', text: item.opportunities }
    ]
  };
  const insights = insightsByKind[kind].filter((insight) => hasText(insight.text));

  if (insights.length === 0) return null;

  return (
    <div className="journey-stop__insights" data-journey-reveal>
      {insights.map((insight) => (
        <p key={insight.label}>
          <span>{insight.label}</span>
          {insight.text}
        </p>
      ))}
    </div>
  );
}

JourneyInsights.propTypes = {
  item: PropTypes.object.isRequired,
  kind: PropTypes.oneOf(['past', 'present', 'future']).isRequired
};

function CurrentFocus({ items }) {
  const entries = items
    .map((item) => ({
      item,
      project: projects.find((project) => project.id === item.projectId)
    }))
    .filter(({ item, project }) => project || hasText(item.description));

  if (entries.length === 0) return null;

  return (
    <ul className="journey-current-focus" data-journey-reveal>
      {entries.map(({ item, project }, index) => (
        <li key={item.id || item.label || index}>
          {hasText(item.label) && <span className="journey-current-focus__label">{item.label}</span>}
          <span className="journey-current-focus__value">
            {project ? project.title : item.description}
          </span>
        </li>
      ))}
    </ul>
  );
}

CurrentFocus.propTypes = {
  items: PropTypes.arrayOf(PropTypes.object).isRequired
};

function JourneyStop({ item, kind, index, side }) {
  const isPast = kind === 'past';
  const isPresent = kind === 'present';
  const isFuture = kind === 'future';
  const fallbackNumber = String(index + 1).padStart(2, '0');
  const number = hasText(item.number) ? item.number : fallbackNumber;
  const title = hasText(item.title) ? item.title : `Milestone ${number}`;
  const summary = hasText(item.summary)
    ? item.summary
    : hasText(item.description)
      ? item.description
      : '';
  const date = hasText(item.date) ? item.date : '';
  const label = hasText(item.label)
    ? item.label
    : isPresent
      ? 'You Are Here'
      : isFuture
        ? 'Next'
        : 'Journey';

  return (
    <li
      className={`journey-stop journey-stop--${kind} journey-stop--${side}`}
      data-journey-stop={item.id || kind}
    >
      <span className="journey-stop__node" aria-hidden="true" />
      <div className="journey-stop__content">
        <div className={`journey-stop__meta${date ? ' journey-stop__meta--dated' : ''}`} data-journey-reveal>
          {isPast ? (
            <span className="journey-stop__milestone-label">
              <span className="journey-stop__number">{number}</span>
              <span aria-hidden="true">/</span>
              <span className="journey-stop__label">{label}</span>
            </span>
          ) : (
            <span className="journey-stop__label">{label}</span>
          )}
          {date && <time>{date}</time>}
        </div>
        <h3 className="journey-stop__title" data-journey-reveal>{title}</h3>
        {summary && <p className="journey-stop__description" data-journey-reveal>{summary}</p>}
        <JourneyInsights item={item} kind={kind} />
        <JourneyArtifact
          image={item.image}
          imageAlt={item.imageAlt}
          caption={item.caption}
          title={title}
        />
        {isPast && <RelatedProjects ids={getProjectIds(item)} />}
        {isPresent && <CurrentFocus items={item.currentFocus || []} />}
      </div>
    </li>
  );
}

JourneyStop.propTypes = {
  item: PropTypes.object.isRequired,
  kind: PropTypes.oneOf(['past', 'present', 'future']).isRequired,
  index: PropTypes.number.isRequired,
  side: PropTypes.oneOf(['left', 'right']).isRequired
};

function OutsideDevelopment({ interests }) {
  const visibleInterests = interests.filter((interest) => (
    interest && (hasText(interest.title) || hasText(interest.description))
  ));

  if (visibleInterests.length === 0) return null;

  return (
    <section className="journey-interests" aria-labelledby="journey-interests-title">
      <p className="eyebrow">Beyond the screen</p>
      <h3 id="journey-interests-title">Outside Development</h3>
      <div className="journey-interests__list">
        {visibleInterests.map((interest, index) => (
          <article key={interest.id || interest.title || index}>
            {hasText(interest.title) && <h4>{interest.title}</h4>}
            {hasText(interest.description) && <p>{interest.description}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}

OutsideDevelopment.propTypes = {
  interests: PropTypes.arrayOf(PropTypes.object).isRequired
};

function createJourneyPath(points) {
  if (points.length === 0) return '';
  return points.map((point, index) => (
    `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
  )).join(' ');
}

function Background() {
  const journeyRef = useRef(null);
  const stops = [
    ...background.milestones.map((item) => ({ item, kind: 'past' })),
    { item: background.present, kind: 'present' },
    { item: background.future, kind: 'future' }
  ];
  const journeyStops = stops.map((stop, index) => ({
    ...stop,
    side: ['left', 'right'].includes(stop.item.side)
      ? stop.item.side
      : index % 2 === 0
        ? 'left'
        : 'right'
  }));

  useGSAP(() => {
    const stage = journeyRef.current;
    if (!stage) return undefined;

    const svg = stage.querySelector('.journey-path');
    const pastTrack = svg.querySelector('.journey-path__past-track');
    const pastProgress = svg.querySelector('.journey-path__past-progress');
    const futurePath = svg.querySelector('.journey-path__future');
    const pastGeometry = svg.querySelector('.journey-path__geometry');
    const movingMarker = svg.querySelector('.journey-path__marker');
    const stopElements = Array.from(stage.querySelectorAll('.journey-stop'));
    const nodeElements = stopElements.map((stop) => stop.querySelector('.journey-stop__node'));
    const presentIndex = journeyStops.findIndex((stop) => stop.kind === 'present');
    const futureIndex = journeyStops.findIndex((stop) => stop.kind === 'future');
    const presentStop = stopElements[presentIndex];
    const futureStop = stopElements[futureIndex];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pastStops = stopElements.slice(0, presentIndex + 1);
    const progressState = { value: 0 };
    const triggers = [];
    const revealedStops = pastStops.map(() => false);
    let pathLength = 0;
    let milestoneProgress = [];
    let resizeObserver;
    let resizeFrame = 0;

    const revealTimelines = reducedMotion ? [] : pastStops.map((stop) => {
      const node = stop.querySelector('.journey-stop__node');
      const revealTargets = Array.from(stop.querySelectorAll('[data-journey-reveal]'));
      const reveal = gsap.timeline({ paused: true });

      reveal.to(node, {
        scale: 1.16,
        duration: 0.16,
        ease: 'power2.out'
      }).to(node, {
        scale: 1,
        duration: 0.22,
        ease: 'power2.out'
      }, '>-0.02');

      if (revealTargets.length > 0) {
        reveal.fromTo(revealTargets, {
          y: 7,
          opacity: 0.9
        }, {
          y: 0,
          opacity: 1,
          duration: 0.28,
          stagger: 0.035,
          ease: 'power2.out'
        }, 0);
      }

      return reveal;
    });

    const updateProgress = () => {
      const progress = reducedMotion ? 1 : Math.max(0, Math.min(1, progressState.value));
      if (pathLength > 0) {
        const point = pastGeometry.getPointAtLength(pathLength * progress);
        gsap.set(pastProgress, { strokeDashoffset: pathLength * (1 - progress) });
        movingMarker.setAttribute('cx', point.x);
        movingMarker.setAttribute('cy', point.y);
      }

      if (milestoneProgress.length !== pastStops.length) return;

      let activeIndex = -1;
      milestoneProgress.forEach((threshold, index) => {
        if (progress + 0.0001 >= threshold) activeIndex = index;
      });

      pastStops.forEach((stop, index) => {
        const reached = progress + 0.0001 >= milestoneProgress[index];
        stop.classList.toggle('is-reached', reached);
        stop.classList.toggle('is-active', reached && index === activeIndex);

        if (!reducedMotion && reached !== revealedStops[index]) {
          revealedStops[index] = reached;
          if (reached) revealTimelines[index].play();
          else revealTimelines[index].reverse();
        }
      });
    };

    const updateGeometry = () => {
      const bounds = stage.getBoundingClientRect();
      const points = nodeElements.map((node) => {
        const nodeBounds = node.getBoundingClientRect();
        return {
          x: nodeBounds.left + nodeBounds.width / 2 - bounds.left,
          y: nodeBounds.top + nodeBounds.height / 2 - bounds.top
        };
      });
      const pastPoints = points.slice(0, presentIndex + 1);
      const futurePoints = points.slice(presentIndex);
      const pastPath = createJourneyPath(pastPoints);

      svg.setAttribute('viewBox', `0 0 ${bounds.width} ${bounds.height}`);
      pastTrack.setAttribute('d', pastPath);
      pastProgress.setAttribute('d', pastPath);
      pastGeometry.setAttribute('d', pastPath);
      futurePath.setAttribute('d', createJourneyPath(futurePoints));
      pathLength = pastGeometry.getTotalLength();
      let distance = 0;
      milestoneProgress = pastPoints.map((point, index) => {
        if (index > 0) {
          const previousPoint = pastPoints[index - 1];
          distance += Math.hypot(point.x - previousPoint.x, point.y - previousPoint.y);
        }
        return pathLength > 0 ? distance / pathLength : 0;
      });

      gsap.set(pastProgress, {
        strokeDasharray: pathLength,
        strokeDashoffset: reducedMotion ? 0 : pathLength * (1 - progressState.value)
      });

      updateProgress();
    };

    updateGeometry();

    const handleResize = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(updateGeometry);
    };

    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(stage);
    } else {
      window.addEventListener('resize', handleResize);
    }

    if (reducedMotion) {
      gsap.set(movingMarker, { autoAlpha: 0 });
      return () => {
        resizeObserver?.disconnect();
        cancelAnimationFrame(resizeFrame);
        window.removeEventListener('resize', handleResize);
      };
    }

    gsap.set(movingMarker, { autoAlpha: 1 });

    if (pastStops.length > 1 && pathLength > 0 && presentStop) {
      const progressTween = gsap.to(progressState, {
        value: 1,
        duration: 1,
        ease: 'none',
        onUpdate: updateProgress,
        scrollTrigger: {
          trigger: nodeElements[0],
          start: 'center 30%',
          endTrigger: nodeElements[presentIndex],
          end: 'center 30%',
          scrub: 0.6,
          invalidateOnRefresh: true
        }
      });
      if (progressTween.scrollTrigger) triggers.push(progressTween.scrollTrigger);
    } else {
      progressState.value = 1;
      updateProgress();
    }

    if (futureStop) {
      const futureContent = futureStop.querySelector('.journey-stop__content');
      const futureReveal = gsap.timeline({ paused: true });
      futureReveal.fromTo(futureContent, {
        y: 7,
        opacity: 0.76
      }, {
        y: 0,
        opacity: 1,
        duration: 0.32,
        ease: 'power2.out'
      });

      triggers.push(ScrollTrigger.create({
        trigger: futureStop,
        start: 'top 78%',
        onEnter: () => futureReveal.restart(),
        onEnterBack: () => futureReveal.restart(),
        onLeaveBack: () => futureReveal.reverse()
      }));
    }

    return () => {
      resizeObserver?.disconnect();
      cancelAnimationFrame(resizeFrame);
      window.removeEventListener('resize', handleResize);
      triggers.forEach((trigger) => trigger.kill());
    };
  }, { scope: journeyRef });

  return (
    <PuzzleDetailPage
      pieceId="background"
      eyebrow={background.intro.eyebrow}
      title={background.intro.title}
      intro={hasText(background.intro.description) ? background.intro.description : ''}
      tone="sand"
    >
      <div className="background-journey">
        <div className="journey-path-stage" ref={journeyRef}>
          <svg
            className="journey-path"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path className="journey-path__past-track" d="M 50 0 L 50 70" />
            <path className="journey-path__past-progress" d="M 50 0 L 50 70" />
            <path className="journey-path__future" d="M 50 70 L 50 100" />
            <path className="journey-path__geometry" d="M 50 0 L 50 70" />
            <circle className="journey-path__marker" cx="50" cy="0" r="7" />
          </svg>
          <ol className="journey-timeline" aria-label="The journey from past to future">
            {journeyStops.map(({ item, kind, side }, index) => (
              <JourneyStop
                key={item.id || kind}
                item={item}
                kind={kind}
                index={index}
                side={side}
              />
            ))}
          </ol>
        </div>

        <OutsideDevelopment interests={background.interests || []} />

        <div className="journey-ending">
          <a className="journey-ending__link" href="#/next">
            Continue to what’s next <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </PuzzleDetailPage>
  );
}

export default Background;
