import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/app/components/Reveal";

export const metadata: Metadata = {
  title: "About",
  description: "About Leonida Field Notes and its fictional sample author.",
};

export default function AboutPage() {
  return (
    <main id="main" className="wrap inner-page">
      <section className="inner-hero" aria-labelledby="about-title">
        <div className="inner-hero-copy"><p className="eyebrow">About this page</p><h1 id="about-title">A fan’s field guide to Leonida.</h1><p>Leonida Field Notes is an independent page for the launch of Grand Theft Auto VI: a place to gather release basics, follow the story setup, and point fans toward Rockstar’s official updates.</p><span className="sample-tag">Genghis F. · fictional sample profile</span></div>
      </section>
      <Reveal><section className="bio-layout" aria-label="Sample author biography">
        <div className="bio-copy"><h2>Curious by nature, hands-on by choice.</h2><p>This sample bio imagines Genghis as a writer, hobby photographer, and enthusiastic note-taker. He likes turning a rough thought into something clear, useful, and a little more human.</p><p>Outside of projects, you might find him browsing a used bookshop, taking the long way home with a camera, or trying a new recipe and making a generous number of edits along the way.</p><p>He believes good work comes from asking better questions, staying open to feedback, and making room for people with different points of view.</p><ul className="interest-list" aria-label="Sample interests"><li>Writing</li><li>Photography</li><li>Games</li><li>Good conversations</li><li>Learning by making</li></ul></div>
        <aside className="profile-card"><h3>Sample profile</h3><p><strong>Based in:</strong> Portland, Oregon (fictional location)</p><p><strong>Current notebook:</strong> Leonida, Vice City, and the details around GTA VI’s launch.</p><p><strong>Interests:</strong> stories, screenshots, music, and how game worlds are built.</p><Link className="button" href="/contact">Get in touch</Link></aside>
      </section></Reveal>
      <Reveal><p className="independent-note"><strong>Fan-made and unofficial.</strong> This page is not affiliated with Rockstar Games. The profile details above are fictional sample content. Grand Theft Auto and related marks belong to their respective owners.</p></Reveal>
    </main>
  );
}
