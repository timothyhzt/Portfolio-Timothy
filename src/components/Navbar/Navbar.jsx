import { useEffect, useRef, useState } from 'react';
import logo from '../../assets/TimLogo.png';
import { usePuzzleTransition } from '../Transition/PuzzleTransitionProvider';

function Navbar() {
  const { route, navigate, startReverse, navigateToSection } = usePuzzleTransition();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const navItems = [
    { label: 'Home', href: '#/', target: 'home', puzzleRoute: null },
    { label: 'Projects', href: '#/projects', target: 'projects', puzzleRoute: 'projects' },
    { label: 'Skills', href: '#/skills', target: 'skills', puzzleRoute: 'skills' },
    { label: 'About', href: '#/about', target: 'about', puzzleRoute: 'background' },
    { label: 'Q&A', href: '#/process', target: 'process', puzzleRoute: 'process' },
    { label: 'Contact', href: '#/contact', target: 'contact', puzzleRoute: 'contact' }
  ];
  const activeRoute = route || 'home';
  const activeTarget = activeRoute === 'background' ? 'about' : activeRoute;

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuRef.current?.querySelector('button')?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleHome = (event) => {
    event?.preventDefault();
    setMenuOpen(false);
    if (route) {
      const image = document.querySelector('.dedicated-piece-anchor img');
      if (!startReverse(route, image)) navigate();
    } else {
      navigate();
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const handleDestination = (event, item) => {
    event.preventDefault();
    setMenuOpen(false);
    if (item.target === 'home') {
      handleHome();
      return;
    }
    navigateToSection(item.puzzleRoute);
  };

  return (
    <>
      <aside className="nav-rail" aria-label="Primary navigation">
        <a className="nav-rail__mark" href="#/" onClick={handleHome} aria-label="Timothy Tu — Home">
          <img src={logo} alt="" />
        </a>
        <nav className="nav-rail__links" aria-label="Portfolio sections">
          {navItems.map((item) => {
            const isActive = activeTarget === item.target;
            return (
              <a
                className={`nav-rail__link${isActive ? ' is-active' : ''}`}
                href={item.href}
                key={item.target}
                aria-current={isActive ? 'page' : undefined}
                onClick={(event) => handleDestination(event, item)}
              >
                <span className="nav-rail__marker" aria-hidden="true" />
                <span className="nav-rail__label">{item.label}</span>
              </a>
            );
          })}
        </nav>
      </aside>

      <header className="mobile-nav" ref={menuRef}>
        <a className="mobile-nav__mark" href="#/" onClick={handleHome} aria-label="Timothy Tu — Home">
          <img src={logo} alt="" />
        </a>
        <button
          type="button"
          className="mobile-nav__toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
          <span aria-hidden="true">{menuOpen ? '×' : '≡'}</span>
        </button>
        <nav
          className={`mobile-nav__menu${menuOpen ? ' is-open' : ''}`}
          id="mobile-navigation"
          aria-label="Mobile navigation"
        >
          {navItems.map((item) => {
            const isActive = activeTarget === item.target;
            return (
              <a
                className={isActive ? 'is-active' : ''}
                href={item.href}
                key={item.target}
                aria-current={isActive ? 'page' : undefined}
                onClick={(event) => handleDestination(event, item)}
              >
                <span>{item.label}</span>
                <i aria-hidden="true" />
              </a>
            );
          })}
        </nav>
      </header>
    </>
  );
}

export default Navbar;
