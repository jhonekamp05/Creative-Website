import {useEffect, useState} from 'react';
import lunch from './assets/lunch.svg';
import Hero from './components/Hero';
import Nav from './components/Nav';
import {categories, dishes, sources, spots, type Category} from './content';
import {useReducedMotion} from './hooks/useReducedMotion';
import {startScroll} from './lib/scroll';

export default function App() {
  const reduced = useReducedMotion();
  const [category, setCategory] = useState<Category>('All');
  const [pick, setPick] = useState<(typeof spots)[number] | null>(null);
  const visibleDishes = dishes.filter(dish => category === 'All' || dish.category === category);

  useEffect(() => startScroll(reduced), [reduced]);

  return (
    <div id="top">
      <p className="disclaimer">This website was created for educational purposes only and does not represent or reflect the official website of the business.</p>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero reduced={reduced} />

        <section className="menu-section" id="menu" aria-labelledby="menu-title">
          <div className="shell section-inner">
            <div className="section-heading">
              <div>
                <p className="kicker">Menu highlights</p>
                <h2 id="menu-title">What sounds good?</h2>
              </div>
              <a className="text-link" href={sources.menu}>Full menu on Toast <span aria-hidden="true">↗</span></a>
            </div>
            <div className="choices filters" role="group" aria-label="Filter dishes">
              {categories.map(option => (
                <button type="button" key={option} aria-pressed={category === option} onClick={() => setCategory(option)}>{option}</button>
              ))}
            </div>
            <p className="sr-only" role="status">{visibleDishes.length} dishes shown</p>
            <ul className="menu-grid">
              {visibleDishes.map(dish => (
                <li className="dish" key={dish.name}>
                  <p className="kicker">{dish.category}</p>
                  <h3>{dish.name}</h3>
                  <p>{dish.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="shell section-inner finder" id="finder" aria-labelledby="finder-title">
          <img src={lunch} width="560" height="330" alt="Illustrated cheesesteak and fries on a diner plate" loading="lazy"/>
          <div>
            <p className="kicker">Meal finder</p>
            <h2 id="finder-title">Pick a craving.</h2>
            <div className="choices cravings" role="group" aria-label="Choose a craving">
              {spots.map(spot => (
                <button type="button" key={spot.label} aria-pressed={pick === spot} onClick={() => setPick(spot)}>{spot.label}</button>
              ))}
            </div>
            <div className="recommendation" role="status">
              {pick ? <><strong>Try the {pick.dish.name}.</strong><p>{pick.dish.description}</p></> : <p>Choose a craving to see a dish from the menu.</p>}
            </div>
          </div>
        </section>

        <section className="visit" id="visit" aria-labelledby="visit-title">
          <div className="shell section-inner visit-inner">
            <div>
              <p className="kicker">Visit</p>
              <h2 id="visit-title">See you on Reef Road.</h2>
              <address>257 Reef Road<br/>Fairfield, CT 06824</address>
              <a className="phone" href="tel:+12032928100">(203) 292-8100</a>
            </div>
            <div className="visit-links">
              <a className="button primary" href={sources.map}>Get directions <span aria-hidden="true">↗</span></a>
              <a className="text-link" href={sources.official}>Official website <span aria-hidden="true">↗</span></a>
              <a className="text-link" href={sources.instagram}>Instagram <span aria-hidden="true">↗</span></a>
              <a className="text-link" href={sources.facebook}>Facebook <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="shell footer">
        <span>Fairfield University · MKTG 2241 A2</span>
        <a href={sources.tourism}>Experience Fairfield listing</a>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
