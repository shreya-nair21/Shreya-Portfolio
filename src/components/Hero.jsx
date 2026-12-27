import { useEffect, useState } from 'react';
import DotPortrait from './DotPortrait.jsx';
import { resume } from '../data.js';

const FIRST = 'Shreya';
const LAST = 'Nair';
const FULL = `${FIRST} ${LAST}`;

export default function Hero() {
  const [count, setCount] = useState(() =>
    typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches ? FULL.length : 0
  );

  useEffect(() => {
    if (count >= FULL.length) return;
    const t = setTimeout(() => setCount((c) => c + 1), 110);
    return () => clearTimeout(t);
  }, [count]);

  const typedFirst = FIRST.slice(0, Math.min(count, FIRST.length));
  const typedSpace = count > FIRST.length ? ' ' : '';
  const typedLast = count > FIRST.length + 1 ? LAST.slice(0, count - FIRST.length - 1) : '';

  return (
    <>
      <div className="hero">
        <div>
          <p className="tag">&lt;SAP + full-stack developer&gt;</p>
          <h1 aria-label={FULL}>
            {typedFirst}
            {typedSpace}
            {typedLast && <span className="hl">{typedLast}</span>}
            <span className="cursor" aria-hidden="true">|</span>
          </h1>
          <p className="line">I build business apps with <b>SAP Fiori</b> and <b>ABAP</b>, and web products with the <b>MERN stack</b>, with a focus on clean design and code that holds up.</p>
          <p className="cta">
            <a className="ghost" href={resume} download>Resume ↓</a>
          </p>
        </div>
        <div className="portrait"><DotPortrait /></div>
      </div>
    </>
  );
}
