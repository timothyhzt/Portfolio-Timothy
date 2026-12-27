import PuzzleDetailPage from '../Transition/PuzzleDetailPage';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import scenariosData from '../../data/scenarios.json';
import { usePuzzleTransition } from '../Transition/PuzzleTransitionProvider';

const optionLetters = ['A', 'B', 'C', 'D'];

const hasText = (value) => typeof value === 'string' && value.trim().length > 0 && !/^TODO\b/i.test(value.trim());

function getOptionLabel(option) {
  return hasText(option?.shortLabel) ? option.shortLabel.trim() : option?.text?.trim() || 'Option';
}

function Process() {
  const { navigate } = usePuzzleTransition();
  const stageRef = useRef(null);
  const transitionTimerRef = useRef(null);
  const transitionLockedRef = useRef(false);
  const section = scenariosData.section || {};
  const scenarios = Array.isArray(scenariosData.scenarios)
    ? scenariosData.scenarios.filter((scenario) =>
      scenario?.id &&
      hasText(scenario.prompt) &&
      Array.isArray(scenario.options) &&
      scenario.options.filter((option) => hasText(option?.text)).length >= 2
    )
    : [];
  const results = scenariosData.results || scenariosData.ending || {};
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [visitorAnswer, setVisitorAnswer] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);
  const [transitionLocked, setTransitionLocked] = useState(false);

  const scenario = scenarios[scenarioIndex];
  const options = scenario?.options?.filter((option) => hasText(option?.text)).slice(0, 4) || [];
  const myAnswer = options.find((option) => option.id === scenario?.myAnswer);
  const matchCount = answers.filter((answer) => answer.matched).length;

  useEffect(() => () => {
    if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current);
  }, []);

  const runSlideTransition = (updateState) => {
    if (transitionLockedRef.current) return;
    transitionLockedRef.current = true;
    setTransitionLocked(true);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const completeUpdate = () => {
      updateState();
      setTransitionLocked(false);
      window.requestAnimationFrame(() => {
        if (!stageRef.current) {
          transitionLockedRef.current = false;
          return;
        }
        if (reducedMotion) {
          transitionLockedRef.current = false;
          setTransitionLocked(false);
          return;
        }
        gsap.fromTo(stageRef.current,
          { x: '12%', opacity: 0 },
          {
            x: '0%',
            opacity: 1,
            duration: 0.38,
            ease: 'power2.out',
            onComplete: () => {
              transitionLockedRef.current = false;
              setTransitionLocked(false);
            }
          }
        );
      });
    };

    if (reducedMotion || !stageRef.current) {
      completeUpdate();
      return;
    }

    gsap.to(stageRef.current, {
      x: '-12%',
      opacity: 0,
      duration: 0.28,
      ease: 'power2.in',
      onComplete: completeUpdate
    });
  };

  const selectAnswer = (optionId) => {
    if (visitorAnswer || transitionLockedRef.current || transitionLocked || !scenario) return;
    const matched = optionId === scenario.myAnswer;
    setVisitorAnswer(optionId);
    setAnswers((current) => [
      ...current.filter((answer) => answer.scenarioId !== scenario.id),
      {
        scenarioId: scenario.id,
        yourAnswer: optionId,
        myAnswer: scenario.myAnswer,
        matched
      }
    ]);
  };

  const advance = () => {
    if (transitionLockedRef.current) return;
    if (scenarioIndex < scenarios.length - 1) {
      runSlideTransition(() => {
        setScenarioIndex((index) => index + 1);
        setVisitorAnswer(null);
      });
    } else {
      runSlideTransition(() => setFinished(true));
    }
  };

  const restart = () => {
    runSlideTransition(() => {
      setScenarioIndex(0);
      setVisitorAnswer(null);
      setAnswers([]);
      setFinished(false);
    });
  };

  const handleContinuePortfolio = () => navigate('projects');

  const getFinalHeading = () => {
    const ranges = Array.isArray(results.matchRanges) ? results.matchRanges : [];
    const range = ranges.find((item) => matchCount >= item.min && matchCount <= item.max);
    if (range?.heading) return range.heading;
    if (matchCount === 0 && results.zeroMatches) return results.zeroMatches;
    if (matchCount === 1 && results.oneMatch) return results.oneMatch;
    if (matchCount === 2 && results.twoMatches) return results.twoMatches;
    if (matchCount === scenarios.length && results.allMatches) return results.allMatches;
    if (matchCount === 0) return 'Different instincts. That probably makes this more interesting.';
    if (matchCount === scenarios.length) return 'Apparently we make a lot of the same calls.';
    return 'A little overlap, a little difference.';
  };

  return (
    <PuzzleDetailPage
      pieceId="process"
      eyebrow={`${section.number || '04'} / ${section.label || 'A Little About Me'}`}
      title={section.heading || 'What Would You Do?'}
      intro={section.description || ''}
      tone="blue"
    >
      {scenarios.length === 0 ? (
        <div className="scenario-empty">
          <p>TODO: Add at least two valid scenarios to <code>src/data/scenarios.json</code>.</p>
        </div>
      ) : finished ? (
        <div className="scenario-ending" key="ending" ref={stageRef} aria-live="polite">
          <p className="scenario-ending__eyebrow">{results.eyebrow || 'That’s it.'}</p>
          <h3>{getFinalHeading()}</h3>
          {results.description && <p className="scenario-ending__description">{results.description}</p>}

          {answers.length > 0 && (
            <ol className="scenario-recap" aria-label="Choice comparison">
              {scenarios.map((item, index) => {
                const answer = answers.find((entry) => entry.scenarioId === item.id);
                const yourOption = item.options.find((option) => option.id === answer?.yourAnswer);
                const theirOption = item.options.find((option) => option.id === item.myAnswer);
                return (
                  <li key={item.id}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <small>You</small>
                      <strong>{answer ? getOptionLabel(yourOption) : 'Not answered'}</strong>
                    </div>
                    <div>
                      <small>Me</small>
                      <strong>{getOptionLabel(theirOption)}</strong>
                    </div>
                  </li>
                );
              })}
            </ol>
          )}

          <div className="scenario-ending__actions">
            <button type="button" onClick={restart} disabled={transitionLocked}>{results.restartLabel || 'Restart'}</button>
            <button type="button" className="scenario-continue" onClick={handleContinuePortfolio} disabled={transitionLocked}>
              {results.continueLabel || 'Continue'} <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="scenario-experience" key={scenario.id} ref={stageRef}>
          <div className="scenario-progress">
            <span className="scenario-progress__label"><i aria-hidden="true" />{String(scenarioIndex + 1).padStart(2, '0')} — {String(scenarios.length).padStart(2, '0')}</span>
            <div aria-hidden="true">
              <span
                style={{
                  width: `${((scenarioIndex + (visitorAnswer ? 1 : 0)) / scenarios.length) * 100}%`
                }}
              />
            </div>
          </div>

          <h3 className="scenario-prompt">{scenario.prompt}</h3>

          <div className="scenario-options" role="group" aria-label="Choose an answer">
            {options.map((option, index) => {
              const isVisitorPick = visitorAnswer === option.id;
              const isMyPick = Boolean(visitorAnswer) && myAnswer?.id === option.id;
              return (
                <button
                  type="button"
                  className={`scenario-option${isVisitorPick ? ' is-your-pick' : ''}${isMyPick ? ' is-my-pick' : ''}`}
                  key={option.id}
                  onClick={() => selectAnswer(option.id)}
                  disabled={Boolean(visitorAnswer) || transitionLocked}
                  aria-pressed={isVisitorPick}
                  style={{ '--option-index': index }}
                >
                  <span className="scenario-option__letter">{optionLetters[index]}</span>
                  <span className="scenario-option__copy">
                    {hasText(option.title) && <strong>{option.title}</strong>}
                    <span className="scenario-option__text">{option.text}</span>
                  </span>
                  {visitorAnswer && (
                    <span className="scenario-option__picks" aria-live="polite">
                      {isVisitorPick && isMyPick
                        ? 'Your pick · My pick'
                        : isVisitorPick
                          ? 'Your pick'
                          : isMyPick
                            ? 'My pick'
                            : ''}
                    </span>
                  )}
                  {!visitorAnswer && <span className="scenario-option__arrow" aria-hidden="true">→</span>}
                </button>
              );
            })}
          </div>

          {visitorAnswer && (
            <div className="scenario-reveal" aria-live="polite">
              <p className="scenario-reveal__status">
                {visitorAnswer === scenario.myAnswer
                  ? (scenario.matchMessage || 'Same pick.')
                  : (scenario.differentMessage || 'Different choice.')}
              </p>
              {hasText(scenario.myExplanation) && (
                <div className="scenario-reveal__take">
                  <span>My take</span>
                  <p>{scenario.myExplanation}</p>
                </div>
              )}
              <button type="button" className="scenario-next" onClick={advance} disabled={transitionLocked}>
                {scenarioIndex < scenarios.length - 1 ? 'Next Question' : 'See Results'} <span aria-hidden="true">→</span>
              </button>
            </div>
          )}
        </div>
      )}
    </PuzzleDetailPage>
  );
}

export default Process;
