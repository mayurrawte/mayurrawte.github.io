const items = [
  { name: 'About', href: '#about' },
  { name: 'Built', href: '#built' },
  { name: 'Photographs', href: '#photographs' },
  { name: 'Writing', href: '#writing' },
];

const Nav = () => (
  <header className="wrap relative z-10 pt-5 flex items-center justify-between text-sm font-medium">
    <a href="#top" className="pill bg-zest text-night" aria-label="Mayur Rawte, top of the page">MR</a>
    <nav aria-label="Main" className="hidden md:flex gap-7 text-bone/75">
      {items.map((i) => (
        <a key={i.href} href={i.href} className="hover:text-zest transition-colors">
          {i.name}
        </a>
      ))}
    </nav>
    <a href="#contact" className="pill bg-zest text-night">Say hello <span aria-hidden="true">↗</span></a>
  </header>
);

export default Nav;
