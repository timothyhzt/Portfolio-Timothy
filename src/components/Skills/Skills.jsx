import { useState } from 'react';
import PropTypes from 'prop-types';
import projects from '../../data/projects';
import skills from '../../data/skills';
import PuzzleDetailPage from '../Transition/PuzzleDetailPage';

const hasText = (value) => (
  typeof value === 'string' &&
  value.trim().length > 0 &&
  !/^TODO\b/i.test(value.trim())
);

const visibleItems = (items) => (
  Array.isArray(items) ? items.filter(hasText) : []
);

const skillShape = PropTypes.shape({
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  category: PropTypes.string.isRequired,
  level: PropTypes.string,
  description: PropTypes.string,
  concepts: PropTypes.arrayOf(PropTypes.string),
  projects: PropTypes.arrayOf(PropTypes.string),
  currentlyLearning: PropTypes.bool,
  learningDescription: PropTypes.string,
  recentlyUsed: PropTypes.bool
});

const projectShape = PropTypes.shape({
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  status: PropTypes.string,
  technologies: PropTypes.arrayOf(PropTypes.string),
  plannedTechnologies: PropTypes.arrayOf(PropTypes.string)
});

function getProjectEvidence(skill) {
  const relatedProjects = (skill.projects || [])
    .map((projectId) => projects.find((project) => project.id === projectId))
    .filter(Boolean);

  const includesSkill = (items = []) => (
    items.some((item) => item.toLowerCase() === skill.name.toLowerCase())
  );

  return {
    usedIn: relatedProjects.filter((project) => includesSkill(project.technologies)),
    plannedFor: relatedProjects.filter((project) => includesSkill(project.plannedTechnologies))
  };
}

function ProjectEvidence({ title, projects: relatedProjects }) {
  if (relatedProjects.length === 0) return null;

  return (
    <div className="skill-evidence">
      <h4>{title}</h4>
      <ul>
        {relatedProjects.map((project) => (
          <li key={project.id}>
            <a href={`#/projects/${encodeURIComponent(project.id)}`}>
              <span>{project.title}</span>
              {hasText(project.status) && <small>{project.status}</small>}
              <span className="skill-evidence__arrow" aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

ProjectEvidence.propTypes = {
  title: PropTypes.string.isRequired,
  projects: PropTypes.arrayOf(projectShape).isRequired
};

function SkillDetails({ skill }) {
  const concepts = visibleItems(skill.concepts);
  const { usedIn, plannedFor } = getProjectEvidence(skill);

  return (
    <div className="skill-detail-content">
      {hasText(skill.description) && <p className="skill-detail-content__description">{skill.description}</p>}
      {skill.currentlyLearning && hasText(skill.learningDescription) && (
        <p className="skill-detail-content__learning">{skill.learningDescription}</p>
      )}
      {concepts.length > 0 && (
        <div className="skill-concepts">
          <h4>Concepts</h4>
          <ul>{concepts.map((concept) => <li key={concept}>{concept}</li>)}</ul>
        </div>
      )}
      <ProjectEvidence title="Used in" projects={usedIn} />
      <ProjectEvidence title="Planned for" projects={plannedFor} />
      {skill.recentlyUsed && <p className="skill-recently-used">Recently used</p>}
    </div>
  );
}

SkillDetails.propTypes = {
  skill: skillShape.isRequired
};

function SkillRow({ skill, expanded, onToggle }) {
  const level = hasText(skill.level) ? skill.level : 'Level to confirm';

  return (
    <li className={`skill-row${expanded ? ' is-expanded' : ''}`}>
      <button
        className="skill-row__trigger"
        type="button"
        aria-expanded={expanded}
        aria-controls={`skill-details-${skill.id}`}
        onClick={onToggle}
      >
        <span className="skill-row__mark" aria-hidden="true">{skill.name.charAt(0)}</span>
        <span className="skill-row__identity">
          <span className="skill-row__name">{skill.name}</span>
          <span className="skill-row__category">{skill.category}</span>
        </span>
        <span className={`skill-level${level === 'Level to confirm' ? ' skill-level--unset' : ''}`}>{level}</span>
        {skill.recentlyUsed && <span className="skill-row__recent">Recently used</span>}
        <span className="skill-row__chevron" aria-hidden="true">{expanded ? '−' : '+'}</span>
      </button>
      <div
        className={`skill-row__details${expanded ? ' is-expanded' : ''}`}
        id={`skill-details-${skill.id}`}
        aria-hidden={!expanded}
        inert={!expanded}
      >
        <div className="skill-row__details-inner">
          <SkillDetails skill={skill} />
        </div>
      </div>
    </li>
  );
}

SkillRow.propTypes = {
  skill: skillShape.isRequired,
  expanded: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired
};

function Skills() {
  const [filter, setFilter] = useState('All');
  const [expandedSkill, setExpandedSkill] = useState(null);
  const learningSkills = skills.filter((skill) => skill.currentlyLearning);
  const establishedSkills = skills.filter((skill) => !skill.currentlyLearning);
  const categories = [...new Set(skills.map((skill) => skill.category))];
  const filters = ['All', ...categories, ...(learningSkills.length ? ['Learning'] : [])];
  const visibleSkills = filter === 'Learning'
    ? []
    : filter === 'All'
      ? establishedSkills
      : skills.filter((skill) => skill.category === filter);
  const visibleCategories = filter === 'All'
    ? categories
    : filter === 'Learning'
      ? []
      : [filter];

  const toggleSkill = (skillId) => {
    setExpandedSkill((current) => current === skillId ? null : skillId);
  };

  const showLearning = filter === 'All' || filter === 'Learning';

  return (
    <PuzzleDetailPage
      pieceId="skills"
      eyebrow="Skills & tools"
      title={<>Skills & <em>Tools.</em></>}
      intro="Technologies I’ve worked with through building, learning, and experimentation."
      tone="mint"
    >
      <div className="skills-experience">
        <div className="skills-filters" role="group" aria-label="Filter skills">
          {filters.map((item) => (
            <button
              className={`skills-filter${filter === item ? ' is-active' : ''}`}
              type="button"
              key={item}
              aria-pressed={filter === item}
              onClick={() => {
                setFilter(item);
                setExpandedSkill(null);
              }}
            >
              {item}
            </button>
          ))}
        </div>

        {visibleCategories.map((category) => {
          const categorySkills = visibleSkills.filter((skill) => skill.category === category);
          if (categorySkills.length === 0) return null;

          return (
            <section className="skills-category" key={category} aria-labelledby={`skills-category-${category.replace(/\W+/g, '-').toLowerCase()}`}>
              <div className="skills-category__heading">
                <h3 id={`skills-category-${category.replace(/\W+/g, '-').toLowerCase()}`}>{category}</h3>
                <span>{String(categorySkills.length).padStart(2, '0')}</span>
              </div>
              <ul className="skills-list">
                {categorySkills.map((skill) => (
                  <SkillRow
                    key={skill.id}
                    skill={skill}
                    expanded={expandedSkill === skill.id}
                    onToggle={() => toggleSkill(skill.id)}
                  />
                ))}
              </ul>
            </section>
          );
        })}

        {showLearning && learningSkills.length > 0 && (
          <section className="skills-learning" aria-labelledby="skills-learning-title">
            <div className="skills-learning__heading">
              <p className="eyebrow">In progress</p>
              <h3 id="skills-learning-title">Currently <em>learning.</em></h3>
              <p>A snapshot of the technologies I’m actively studying.</p>
            </div>
            <ul className="skills-list skills-list--learning">
              {learningSkills.map((skill) => (
                <SkillRow
                  key={skill.id}
                  skill={skill}
                  expanded={expandedSkill === skill.id}
                  onToggle={() => toggleSkill(skill.id)}
                />
              ))}
            </ul>
          </section>
        )}
      </div>
    </PuzzleDetailPage>
  );
}

export default Skills;
