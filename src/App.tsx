import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import OpenSource from './components/OpenSource';
import Photography from './components/Photography';
import Writing from './components/Writing';
import Contact from './components/Contact';

// The build turns this into plain HTML and ships no script, so state and handlers do nothing.
const App = () => (
  <div id="top">
    <Nav />
    <main>
      <Hero />
      <div className="bg-paper text-coal">
        <About />
      </div>
      <OpenSource />
      <div className="bg-paper text-coal">
        <Photography />
        <Writing />
      </div>
      <Contact />
    </main>
    <footer className="wrap pb-8 flex flex-col sm:flex-row items-baseline justify-between gap-2 text-sm text-bone/60">
      <p>© {new Date().getFullYear()} Mayur Rawte · Bengaluru, India</p>
      <a href="https://github.com/mayurrawte/mayurrawte.github.io" target="_blank" rel="noopener noreferrer" className="hover:text-bone transition-colors">
        Source on GitHub
      </a>
    </footer>
  </div>
);

export default App;
