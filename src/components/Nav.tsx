
const items = [
  { name: 'About', href: '#about' },
  { name: 'Work', href: '#work' },
  { name: 'Open source', href: '#open-source' },
  { name: 'Apps', href: '#apps' },
  { name: 'Photography', href: '#photography' },
  { name: 'Writing', href: '#writing' },
];

const Nav = () => (
  <header className="sticky top-0 z-40 border-b border-line bg-black/75 backdrop-blur-md">
    <nav className="max-w-page mx-auto px-5 md:px-8 h-14 flex items-center justify-between gap-6" aria-label="Main">
      <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight">
        <img src="/mayur-small.webp" alt="" width={28} height={28} className="w-7 h-7 rounded-full object-cover object-top" />
        Mayur Rawte
      </a>
      <div className="flex items-center gap-6 text-[14.5px] text-sub">
        {items.map((i) => (
          <a key={i.href} href={i.href} className="hidden md:inline hover:text-ink transition-colors">
            {i.name}
          </a>
        ))}
        <a href="#contact" className="btn py-1.5 px-4 text-[14px] text-ink">Contact</a>
      </div>
    </nav>
  </header>
);

export default Nav;
