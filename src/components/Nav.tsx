export default function Nav() {
  return (
    <header className="header">
      <div className="shell header-inner">
        <a className="brand" href="#top" aria-label="Reef Shack, back to top">
          <span className="brand-mark" aria-hidden="true">≈</span>
          Reef Shack
        </a>
        <nav aria-label="Main navigation">
          <a href="#menu">Menu</a>
          <a href="#finder">Meal finder</a>
          <a href="#visit">Visit</a>
        </nav>
      </div>
    </header>
  );
}
