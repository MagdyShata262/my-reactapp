function Header() {
  return (
    <header className="site-header">
      <a className="site-brand" href="#home" aria-label="React Playground home">
        React Playground
      </a>
      <nav className="site-nav" aria-label="Main navigation">
        <a href="#welcome">Welcome</a>
        <a href="#counter">Counter</a>
      </nav>
    </header>
  );
}

export default Header;
