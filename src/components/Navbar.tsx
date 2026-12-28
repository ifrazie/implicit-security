import React from 'react';

export const Navbar = () => {
  return (
    <header>
      <div className="header-in">
        <a className="wordmark" href="#top"><span className="mark" aria-hidden="true"></span>Implicit Security</a>
        <nav aria-label="Site">
          <a href="#palisade">Palisade</a>
          <a href="#holdbound">Holdbound</a>
          <a href="#proofbound">Proofbound</a>
          <a href="#why-us">Company</a>
          <a className="contact-link" href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
};
