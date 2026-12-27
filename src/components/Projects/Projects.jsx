import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import projects from '../../data/projects';
import PuzzleDetailPage from '../Transition/PuzzleDetailPage';

const hasText = (value) => (
  typeof value === 'string' &&
  value.trim().length > 0 &&
  !/^TODO\b/i.test(value.trim())
);

const availableItems = (items) => (
  Array.isArray(items) ? items.filter((item) => item && Object.values(item).some(hasText)) : []
);

const visibleListItems = (items) => (
  Array.isArray(items) ? items.filter(hasText) : []
);

const getProjectIdFromHash = () => {
  if (typeof window === 'undefined') return null;
  const match = window.location.hash.match(/^#\/projects\/([^/]+)/);
  return match ? decodeURIComponent(match[1]) : null;
};

const projectShape = PropTypes.shape({
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  description: PropTypes.string,
  status: PropTypes.string,
  projectType: PropTypes.string,
  role: PropTypes.string,
  started: PropTypes.string,
  technologies: PropTypes.arrayOf(PropTypes.string),
  plannedTechnologies: PropTypes.arrayOf(PropTypes.string),
  links: PropTypes.shape({
    github: PropTypes.string,
    demo: PropTypes.string
  }),
  heroImage: PropTypes.string,
  heroImageAlt: PropTypes.string,
  overview: PropTypes.string,
  motivation: PropTypes.string,
  technical: PropTypes.shape({
    summary: PropTypes.string,
    architecture: PropTypes.string,
    data: PropTypes.string,
    other: PropTypes.arrayOf(PropTypes.string)
  }),
  features: PropTypes.arrayOf(PropTypes.shape({
    title: PropTypes.string,
    description: PropTypes.string,
    detail: PropTypes.string,
    image: PropTypes.string,
    alt: PropTypes.string,
    caption: PropTypes.string
  })),
  challenges: PropTypes.arrayOf(PropTypes.shape({
    title: PropTypes.string,
    problem: PropTypes.string,
    solution: PropTypes.string,
    lesson: PropTypes.string
  })),
  learning: PropTypes.arrayOf(PropTypes.string),
  futurePlans: PropTypes.arrayOf(PropTypes.string),
  gallery: PropTypes.arrayOf(PropTypes.shape({
    src: PropTypes.string,
    alt: PropTypes.string,
    caption: PropTypes.string
  })),
  buildLog: PropTypes.arrayOf(PropTypes.shape({
    date: PropTypes.string,
    title: PropTypes.string,
    description: PropTypes.string
  }))
});

function ProjectImage({ src, alt, title, caption, className = '' }) {
  const imageRef = useRef(null);
  const frameRequestRef = useRef(null);
  const majorImage = className.includes('project-showcase__image') ||
    className.includes('project-case-study__hero');

  const handlePointerMove = (event) => {
    if (!majorImage || event.pointerType !== 'mouse') return;
    const target = event.currentTarget;
    const clientX = event.clientX;
    const clientY = event.clientY;
    if (frameRequestRef.current) cancelAnimationFrame(frameRequestRef.current);
    frameRequestRef.current = requestAnimationFrame(() => {
      if (!target.isConnected) return;
      const rect = target.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width - 0.5) * 8;
      const y = ((clientY - rect.top) / rect.height - 0.5) * 8;
      target.style.setProperty('--image-x', `${x.toFixed(2)}px`);
      target.style.setProperty('--image-y', `${y.toFixed(2)}px`);
      target.style.setProperty('--frame-x', `${(x * 0.35).toFixed(2)}px`);
      target.style.setProperty('--frame-y', `${(y * 0.35).toFixed(2)}px`);
    });
  };

  const resetPointer = (event) => {
    if (!majorImage) return;
    event.currentTarget.style.setProperty('--image-x', '0px');
    event.currentTarget.style.setProperty('--image-y', '0px');
    event.currentTarget.style.setProperty('--frame-x', '0px');
    event.currentTarget.style.setProperty('--frame-y', '0px');
  };

  return (
    <figure
      ref={imageRef}
      className={`project-image ${majorImage ? 'project-image--reveal' : ''} ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      {hasText(src) ? (
        <img src={src} alt={hasText(alt) ? alt : `${title} screenshot`} loading="lazy" />
      ) : (
        <div className="project-image__placeholder" role="img" aria-label={`${title} screenshot not added yet`}>
          <span className="project-image__monogram" aria-hidden="true">{title.charAt(0)}</span>
          <span className="project-image__placeholder-label">Project imagery in progress</span>
        </div>
      )}
      {hasText(caption) && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

ProjectImage.propTypes = {
  src: PropTypes.string,
  alt: PropTypes.string,
  title: PropTypes.string.isRequired,
  caption: PropTypes.string,
  className: PropTypes.string
};

function ProjectLinks({ links, className = '' }) {
  const github = links && hasText(links.github) ? links.github : null;
  const demo = links && hasText(links.demo) ? links.demo : null;

  if (!github && !demo) return null;

  return (
    <div className={`project-links ${className}`}>
      {demo && <a className="project-link project-link--primary" href={demo} target="_blank" rel="noreferrer">Live demo <span aria-hidden="true">↗</span></a>}
      {github && <a className="project-link" href={github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>}
    </div>
  );
}

ProjectLinks.propTypes = {
  links: PropTypes.shape({
    github: PropTypes.string,
    demo: PropTypes.string
  }),
  className: PropTypes.string
};

function ProjectShowcase({ project, index }) {
  const technologies = visibleListItems(project.technologies);
  const plannedTechnologies = visibleListItems(project.plannedTechnologies);

  return (
    <article className={`project-showcase${index % 2 === 1 ? ' project-showcase--reverse' : ''}`}>
      <ProjectImage
        src={project.heroImage}
        alt={project.heroImageAlt}
        title={project.title}
        className="project-showcase__image"
      />
      <div className="project-showcase__copy">
        <div className="project-showcase__eyebrow">
          <span className="project-showcase__number"><i aria-hidden="true" />{String(index + 1).padStart(2, '0')}{hasText(project.projectType) && ` / ${project.projectType}`}</span>
          {hasText(project.status) && <span className="project-status"><i aria-hidden="true" />{project.status}</span>}
        </div>
        <h3>{project.title}</h3>
        {hasText(project.subtitle) && <p className="project-showcase__subtitle">{project.subtitle}</p>}
        {hasText(project.description) && <p className="project-showcase__description">{project.description}</p>}
        {hasText(project.role) && <p className="project-showcase__role"><strong>Role</strong> {project.role}</p>}
        {technologies.length > 0 && (
          <div className="project-showcase__tech">
            <span>Built with</span>
            <ul>{technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
          </div>
        )}
        {plannedTechnologies.length > 0 && (
          <div className="project-showcase__tech project-showcase__tech--planned">
            <span>Planned</span>
            <ul>{plannedTechnologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
          </div>
        )}
        <ProjectLinks links={project.links} />
        <a className="project-view-link" href={`#/projects/${encodeURIComponent(project.id)}`}>
          View project <span aria-hidden="true">↓</span>
        </a>
      </div>
    </article>
  );
}

ProjectShowcase.propTypes = {
  project: projectShape.isRequired,
  index: PropTypes.number.isRequired
};

function ProjectCaseStudy({ project }) {
  const technologies = visibleListItems(project.technologies);
  const plannedTechnologies = visibleListItems(project.plannedTechnologies);
  const features = availableItems(project.features);
  const challenges = availableItems(project.challenges);
  const gallery = availableItems(project.gallery);
  const buildLog = availableItems(project.buildLog);
  const learning = visibleListItems(project.learning);
  const futurePlans = visibleListItems(project.futurePlans);
  const technical = project.technical || {};
  const technicalItems = [
    { title: 'Architecture', content: technical.architecture },
    { title: 'Data handling', content: technical.data }
  ].filter((item) => hasText(item.content));
  const otherTechnical = visibleListItems(technical.other);

  return (
    <div className="project-case-study">
      <a className="project-case-study__back" href="#/projects">← All projects</a>
      <div className="project-case-study__hero">
        <ProjectImage src={project.heroImage} alt={project.heroImageAlt} title={project.title} className="project-case-study__hero" />
        <div className="project-case-study__identity">
          {hasText(project.projectType) && <p className="eyebrow">{project.projectType}</p>}
          {hasText(project.subtitle) && <p className="project-case-study__subtitle">{project.subtitle}</p>}
          {hasText(project.status) && <span className="project-status"><i aria-hidden="true" />{project.status}</span>}
          <div className="project-case-study__facts">
            {hasText(project.role) && <p><span>Role</span>{project.role}</p>}
            {hasText(project.started) && <p><span>Started</span>{project.started}</p>}
          </div>
          <ProjectLinks links={project.links} />
        </div>
      </div>

      <div className="project-case-study__sections">
        {hasText(project.overview) && (
          <section className="project-detail-section">
            <p className="project-detail-section__label">Overview</p>
            <div><h4>What it is</h4><p>{project.overview}</p></div>
          </section>
        )}
        {hasText(project.motivation) && (
          <section className="project-detail-section">
            <p className="project-detail-section__label">Motivation</p>
            <div><h4>Why I started</h4><p>{project.motivation}</p></div>
          </section>
        )}
        {(technologies.length > 0 || plannedTechnologies.length > 0 || hasText(technical.summary) || technicalItems.length > 0 || otherTechnical.length > 0) && (
          <section className="project-detail-section">
            <p className="project-detail-section__label">Technical implementation</p>
            <div>
              <h4>Technical implementation</h4>
              {hasText(technical.summary) && <p>{technical.summary}</p>}
              {technicalItems.map((item) => <p key={item.title}><strong>{item.title}:</strong> {item.content}</p>)}
              {otherTechnical.length > 0 && <ul>{otherTechnical.map((item) => <li key={item}>{item}</li>)}</ul>}
              {technologies.length > 0 && <TechnologyList label="Current technologies" items={technologies} />}
              {plannedTechnologies.length > 0 && <TechnologyList label="Planned technologies" items={plannedTechnologies} />}
            </div>
          </section>
        )}
        {features.length > 0 && (
          <section className="project-detail-section project-detail-section--stacked">
            <p className="project-detail-section__label">Features</p>
            <div>
              <h4>What it can do</h4>
              <div className="project-feature-list">
                {features.map((feature, index) => (
                  <article className="project-feature" key={`${feature.title || 'feature'}-${index}`}>
                    {hasText(feature.image) && <ProjectImage src={feature.image} alt={feature.alt} caption={feature.caption} title={feature.title || project.title} />}
                    <div>
                      {hasText(feature.title) && <h5>{feature.title}</h5>}
                      {hasText(feature.description) && <p>{feature.description}</p>}
                      {hasText(feature.detail) && <p>{feature.detail}</p>}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
        {gallery.length > 0 && (
          <section className="project-detail-section project-detail-section--stacked">
            <p className="project-detail-section__label">Gallery</p>
            <div>
              <h4>In progress</h4>
              <div className="project-gallery">
                {gallery.map((image, index) => (
                  <ProjectImage key={`${image.src}-${index}`} src={image.src} alt={image.alt} caption={image.caption} title={project.title} />
                ))}
              </div>
            </div>
          </section>
        )}
        {challenges.length > 0 && (
          <section className="project-detail-section project-detail-section--stacked">
            <p className="project-detail-section__label">Challenges & solutions</p>
            <div>
              <h4>Problems, solutions, lessons</h4>
              <div className="project-challenge-list">
                {challenges.map((challenge, index) => (
                  <article className="project-challenge" key={`${challenge.title || 'challenge'}-${index}`}>
                    {hasText(challenge.title) && <h5>{challenge.title}</h5>}
                    {hasText(challenge.problem) && <p><strong>Challenge</strong>{challenge.problem}</p>}
                    {hasText(challenge.solution) && <p><strong>Solution</strong>{challenge.solution}</p>}
                    {hasText(challenge.lesson) && <p><strong>What I learned</strong>{challenge.lesson}</p>}
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
        {learning.length > 0 && (
          <ProjectListSection title="What I'm learning" items={learning} />
        )}
        {futurePlans.length > 0 && (
          <ProjectListSection title="What's next" items={futurePlans} />
        )}
        {buildLog.length > 0 && (
          <section className="project-detail-section project-detail-section--stacked">
            <p className="project-detail-section__label">Development journey</p>
            <div>
              <h4>Build log</h4>
              <ol className="project-build-log">
                {buildLog.map((entry, index) => (
                  <li key={`${entry.date || 'entry'}-${index}`}>
                    {hasText(entry.date) && <time dateTime={entry.date}>{entry.date}</time>}
                    {hasText(entry.title) && <h5>{entry.title}</h5>}
                    {hasText(entry.description) && <p>{entry.description}</p>}
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

ProjectCaseStudy.propTypes = {
  project: projectShape.isRequired
};

function TechnologyList({ label, items }) {
  return (
    <div className="project-detail-tech">
      <span>{label}</span>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </div>
  );
}

TechnologyList.propTypes = {
  label: PropTypes.string.isRequired,
  items: PropTypes.arrayOf(PropTypes.string).isRequired
};

function ProjectListSection({ title, items }) {
  return (
    <section className="project-detail-section">
      <p className="project-detail-section__label">{title}</p>
      <div><h4>{title}</h4><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></div>
    </section>
  );
}

ProjectListSection.propTypes = {
  title: PropTypes.string.isRequired,
  items: PropTypes.arrayOf(PropTypes.string).isRequired
};

function Projects() {
  const [projectId, setProjectId] = useState(getProjectIdFromHash);
  const selectedProject = projects.find((project) => project.id === projectId);

  useEffect(() => {
    const syncProjectFromHash = () => setProjectId(getProjectIdFromHash());
    window.addEventListener('hashchange', syncProjectFromHash);
    return () => window.removeEventListener('hashchange', syncProjectFromHash);
  }, []);

  return (
    <PuzzleDetailPage
      pieceId="projects"
      eyebrow={selectedProject ? 'Project case study' : 'Selected work'}
      title={selectedProject ? selectedProject.title : <>Work as <em>proof.</em></>}
      intro={selectedProject ? (hasText(selectedProject.description) ? selectedProject.description : '') : 'Two active builds, documented as they take shape.'}
      tone="mist"
    >
      {selectedProject ? (
        <ProjectCaseStudy project={selectedProject} />
      ) : (
        <div className="projects-showcase">
          <span className="projects-watermark" aria-hidden="true">Projects</span>
          {projects.map((project, index) => <ProjectShowcase key={project.id} project={project} index={index} />)}
        </div>
      )}
    </PuzzleDetailPage>
  );
}

export default Projects;
