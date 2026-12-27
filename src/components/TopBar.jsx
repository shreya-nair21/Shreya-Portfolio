import { useEffect, useState } from 'react';
import IconLink from './Icon.jsx';
import { socials, resume } from '../data.js';

const links = [['', 'Home'], ['certs', 'Certifications'], ['work', 'Projects'], ['skills', 'Skills']];

export default function TopBar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) setActive(e.target.id);
    }), { rootMargin: '-40% 0px -55% 0px' });
    document.querySelectorAll('section[id], .hero').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <header>
      <div className="wrap bar">
        <a className="logo" href="#">Shreya Nair</a>
        <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
          {links.map(([id, text]) => (
            <a key={text} href={`#${id}`} className={id && active === id ? 'on' : ''}>{text}</a>
          ))}
        </nav>
        <div className="icons">
          {socials.map((s) => <IconLink key={s.label} {...s} />)}
          {/* <IconLink url={resume} label="Résumé" icon="fa-solid fa-file-arrow-down" download /> */}
        </div>
        <button id="menu" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
      </div>
    </header>
  );
}
