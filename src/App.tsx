import Nav from './components/Nav';
import Hero from './components/Hero';
import Work from './components/Work';
import OpenSource from './components/OpenSource';
import Apps from './components/Apps';
import Photography from './components/Photography';
import Writing from './components/Writing';
import About from './components/About';
import Contact from './components/Contact';

const App = () => (
  <div id="top" className="min-h-screen">
    <Nav />
    <main>
      <Hero />
      <Work />
      <OpenSource />
      <Apps />
      <Photography />
      <Writing />
      <About />
      <Contact />
    </main>
    <footer className="border-t border-line">
      <div className="max-w-page mx-auto px-5 md:px-8 py-8 flex flex-col sm:flex-row items-baseline justify-between gap-2 text-sm text-faint">
        <p>© {new Date().getFullYear()} Mayur Rawte · Bengaluru, India</p>
        <p>
          <a href="https://github.com/mayurrawte/mayurrawte.github.io" target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors">
            Source on GitHub
          </a>
        </p>
      </div>
    </footer>
  </div>
);

export default App;
