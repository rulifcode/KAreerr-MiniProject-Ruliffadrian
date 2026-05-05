export default function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-frame" aria-hidden="true" />
      <div className="hero-copy">
        <p className="micro-label">Junior Frontend Developer</p>
        <h1 id="hero-title">
          <span>Rulif</span> Fadria Nirwansyah
        </h1>
        <div className="hero-actions">
          <a href="#project">View Project</a>
          <a href="https://rulifweb.vercel.app/" target="_blank" rel="noreferrer">
            View Web Rulif React
          </a>
        </div>
      </div>
      <a className="scroll-cue" href="#project" aria-label="Scroll ke project">
        &darr;
      </a>
    </section>
  );
}
