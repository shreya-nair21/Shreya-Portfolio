import { marquee } from '../data.js';

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      {[0, 1].map((copy) => (
        <div key={copy}>
          {[...marquee, ...marquee].map((word, i) => <span key={i}>{word}<i>✦</i></span>)}
        </div>
      ))}
    </div>
  );
}
