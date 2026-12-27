import { useRef, useState } from 'react';
import IconLink from './Icon.jsx';
import { featured, more, github } from '../data.js';

function RepoLink({ name, repo }) {
  return <IconLink url={`${github}/${repo}`} label={`${name} on GitHub`} icon="fa-brands fa-github" />;
}

function Carousel() {
  const track = useRef(null);
  const [index, setIndex] = useState(0);
  const at = () => Math.round(track.current.scrollLeft / track.current.clientWidth);
  const go = (i) => {
    const n = featured.length;
    track.current.scrollTo({ left: ((i + n) % n) * track.current.clientWidth, behavior: 'smooth' });
  };

  return (
    <>
      <div className="carousel">
        <div className="track" ref={track} onScroll={() => setIndex(at())}>
          {featured.map((p) => (
            <div className="slide" key={p.name}>
              {p.image ? <img src={p.image} alt={`${p.name} screenshot`} /> : <div className={`art ${p.art}`} />}
              <div className="info">
                <h3>{p.name}</h3><p>{p.desc}</p><small>{p.stack}</small>
                <RepoLink {...p} />
              </div>
            </div>
          ))}
        </div>
        <button className="arr prev" aria-label="Previous project" onClick={() => go(at() - 1)}>‹</button>
        <button className="arr next" aria-label="Next project" onClick={() => go(at() + 1)}>›</button>
      </div>
      <div className="dashes">
        {featured.map((p, i) => (
          <button key={p.name} aria-label={`Project ${i + 1}`} className={i === index ? 'on' : ''} onClick={() => go(i)} />
        ))}
      </div>
    </>
  );
}

export default function Projects() {
  return (
    <section id="work">
      <div className="head">
        <h2>/ Projects</h2>
        <a className="s" href={`${github}?tab=repositories`}>View all projects →</a>
      </div>
      <Carousel />
      <div className="cards">
        {more.map((p) => (
          <article className="card" key={p.name}>
            <div className="top"><i className="fa-regular fa-folder-open" aria-hidden="true" /><RepoLink {...p} /></div>
            <h3>{p.name}</h3><p>{p.desc}</p><small>{p.stack}</small>
          </article>
        ))}
      </div>
    </section>
  );
}
