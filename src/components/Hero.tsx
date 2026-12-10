import {useEffect, useRef} from 'react';
import coast from '../assets/coast.svg';
import {clamp} from '../lib/math';
import {onFrame} from '../lib/scroll';
import {createRemap} from '../lib/timeRemap';

const drift = createRemap([[0, 0], [0.5, 16], [1, 38]], 38);

export default function Hero({reduced}: {reduced: boolean}) {
  const section = useRef<HTMLElement>(null);
  const illustration = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const root = section.current;
    const image = illustration.current;
    if (!root || !image || reduced) return;
    let previous = -1;

    const stop = onFrame(() => {
      const rect = root.getBoundingClientRect();
      const progress = clamp(-rect.top / rect.height, 0, 1);
      const offset = Math.round(Math.min(drift.at(progress), image.offsetHeight * 0.06));
      if (offset === previous) return;
      image.style.transform = `translateY(${offset}px) scale(1.14)`;
      previous = offset;
    });

    return () => {
      stop();
      image.style.removeProperty('transform');
    };
  }, [reduced]);

  return (
    <section className="hero shell" ref={section} aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="kicker">Fairfield, Connecticut</p>
        <h1 id="hero-title">Reef<br/>Shack<span>.</span></h1>
        <p className="hero-description">All-day breakfast, cheesesteaks, and New England seafood on Reef Road.</p>
        <div className="actions">
          <a className="button primary" href="#menu">Explore the menu <span aria-hidden="true">↓</span></a>
          <a className="text-link" href="#visit">Find the Shack <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="hero-art">
        <img ref={illustration} src={coast} width="720" height="620" alt="Illustrated seaside shack with a red roof, waves, and a setting sun"/>
      </div>
    </section>
  );
}
