import Link from "next/link";
import { Reveal } from "@/app/components/Reveal";

function CalendarIcon() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2"/><path d="M7 3v4m10-4v4M3 10h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>;
}

function ControllerIcon() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 8h12a4 4 0 0 1 3.8 5l-1 3.5a2 2 0 0 1-3.2 1L15 15H9l-2.6 2.5a2 2 0 0 1-3.2-1L2.2 13A4 4 0 0 1 6 8Z" stroke="currentColor" strokeWidth="2"/><path d="M7 10v4m-2-2h4m7-1h.01m3 2h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>;
}

function CheckIcon() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12 4 4L19 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export default function HomePage() {
  return (
    <main id="main" className="wrap">
      <section className="hero" aria-labelledby="hero-title">
        <div className="vice-scene" aria-hidden="true">
          <div className="vice-sun"/><div className="sun-slice"/><div className="coast"/><div className="sea"/><div className="sea-lines"/><div className="palm palm-one"/><div className="palm palm-two"/>
          <div className="scene-stamp">VICE CITY<br/>LEONIDA</div>
        </div>
        <div className="hero-copy">
          <p className="release-label">Grand Theft Auto VI · Out now</p>
          <h1 id="hero-title">Vice City is waiting.</h1>
          <p>The next chapter has arrived. Follow Jason and Lucia into Leonida, where a failed score pulls two partners into a conspiracy stretching across the state.</p>
          <div className="hero-actions">
            <Link className="button" href="#launch">See launch details</Link>
            <a className="button secondary" href="https://www.rockstargames.com/VI" target="_blank" rel="noopener noreferrer">Visit Rockstar’s official page</a>
          </div>
        </div>
      </section>
      <Reveal><section className="release-strip" aria-label="GTA VI release facts">
        <div className="strip-item"><span className="strip-symbol"><CalendarIcon/></span><div className="strip-copy"><strong>November 19, 2026</strong><span>Official release date</span></div></div>
        <div className="strip-item"><span className="strip-symbol"><ControllerIcon/></span><div className="strip-copy"><strong>PS5 · Xbox Series X|S</strong><span>Available console platforms</span></div></div>
        <div className="strip-item"><span className="strip-symbol"><CheckIcon/></span><div className="strip-copy"><strong>Now available</strong><span>Welcome to Leonida</span></div></div>
      </section></Reveal>
      <Reveal><section className="content-section" id="story" aria-labelledby="story-title">
        <div className="section-heading"><h2 id="story-title">A bad score. A long way home.</h2><p>Leonida looks like paradise from the highway. For Jason and Lucia, the trouble starts when a job goes wrong.</p></div>
        <div className="story-layout">
          <article className="story-card"><h3>Two partners against the whole state.</h3><p>Jason and Lucia find themselves caught in a criminal conspiracy across Leonida. Their best chance of making it through is to rely on each other.</p></article>
          <aside className="story-aside"><div><h3>Sunshine has a shadow.</h3><p>From Vice City to the wider state, this is a new story set in a place built on bright coastlines, back roads, and dangerous alliances.</p></div><p className="character-note"><span>JASON + LUCIA</span><br/>A partnership under pressure.</p></aside>
        </div>
      </section></Reveal>
      <Reveal><section className="launch-section" id="launch" aria-labelledby="launch-title">
        <div className="launch-layout">
          <div><h2 id="launch-title">The launch, at a glance.</h2><p className="section-lede">Grand Theft Auto VI is out now. Here are the release details confirmed on Rockstar’s official game page.</p><a className="official-link" href="https://www.rockstargames.com/VI" target="_blank" rel="noopener noreferrer">Check Rockstar for current updates <span aria-hidden="true">↗</span></a></div>
          <dl className="launch-facts">
            <div><dt>Release date</dt><dd><strong>November 19, 2026</strong><span>Thursday</span></dd></div>
            <div><dt>Status</dt><dd><strong>Available now</strong><span>Out since November 19</span></dd></div>
            <div><dt>Platforms</dt><dd><strong>PlayStation 5</strong><span>Also available on Xbox Series X|S</span></dd></div>
            <div><dt>Setting</dt><dd><strong>Leonida</strong><span>Including Vice City</span></dd></div>
          </dl>
        </div>
      </section></Reveal>
      <p className="fineprint">Leonida Field Notes is an independent fan-made page and is not affiliated with Rockstar Games. Grand Theft Auto and related marks belong to their respective owners. Release information checked against <a href="https://www.rockstargames.com/VI" target="_blank" rel="noopener noreferrer">Rockstar Games’ official GTA VI page</a>.</p>
    </main>
  );
}
