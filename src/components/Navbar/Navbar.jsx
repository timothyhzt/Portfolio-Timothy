import logo from '../../assets/TimLogo.png';
import { usePuzzleTransition } from '../Transition/PuzzleTransitionProvider';

function Navbar() {
  const { route, navigate, startReverse } = usePuzzleTransition();
  const homeHref = '#/';
  const puzzleLinks = [
    ['Home', '#/', 'home'],
    ['Background', '#/background', 'background'],
    ['Skills', '#/skills', 'skills'],
    ['Projects', '#/projects', 'projects'],
    ['Contact', '#/contact', 'contact']
  ];

  return (
    <nav className="site-navbar" aria-label="Main navigation">
      <a className="navbar-logo" href={homeHref} onClick={(event) => {
        event.preventDefault();
        if (route) {
          const image = document.querySelector('.dedicated-piece-anchor img');
          if (!startReverse(route, image)) navigate();
        } else {
          navigate();
          window.scrollTo({ top: 0, behavior: 'instant' });
        }
      }} aria-label="Timothy Tu home">
        <img src={logo} alt="" />
        <span>Timothy Tu</span>
      </a>
      <div className="site-nav">
        {puzzleLinks.map(([label, href, target]) => (
          <a
            href={href}
            key={label}
            onClick={(event) => {
              event.preventDefault();
              if (target === 'home') {
                if (route) {
                  const image = document.querySelector('.dedicated-piece-anchor img');
                  if (!startReverse(route, image)) navigate();
                } else {
                  navigate();
                  window.scrollTo({ top: 0, behavior: 'instant' });
                }
                return;
              }
              navigate(target);
            }}
          >
            {label}
          </a>
        ))}
      </div>
      <a className="navbar-link" href="#/contact" onClick={(event) => {
        event.preventDefault();
        navigate('contact');
      }}>
        Contact <span aria-hidden="true">↗</span>
      </a>
    </nav>
  );
}

export default Navbar;
