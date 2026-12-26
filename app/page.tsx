import Flex from "@/components/Flex";
import Header from "@/components/Header";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import SolutionVisual from "@/components/SolutionVisual";
import SelectedConcepts from "@/components/SelectedConcepts";
import { audiences, solutions, whyWebFlex } from "@/lib/data";

const steps = [
  ["Discovery", "We learn the problem, the people and what success looks like."],
  ["Planning", "We research options and agree the scope."],
  ["Development", "We build in visible stages."],
  ["Testing", "We try it with realistic inputs and your feedback."],
  ["Delivery", "You receive the solution and know how to use it."],
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#home">Skip to content</a>
      <Header />
      <main id="home" tabIndex={-1}>
        <section className="hero">
          <Flex />
          <h1>Technology that <i>bends</i> to your problem.</h1>
          <div className="intro">
            <p>WebFlex is a founder-led digital solutions company. We turn business challenges into websites, software, automation and AI that do a real job.</p>
            <p><a className="btn" href="#contact">Start a project</a><a href="#solutions">Explore what we build</a></p>
          </div>
        </section>

        <section id="services" className="paper">
          <h2>Six ways we move you forward</h2>
          <Services />
        </section>

        <section id="solutions" className="char">
          <h2>Solutions we build</h2>
          <p className="solutions-note">Illustrative capability examples showing the types of systems WebFlex can design and deliver for your business—not past client deployments.</p>
          {solutions.map((item, i) => (
            <article key={item.title} className="case">
              <SolutionVisual n={i} />
              <div>
                <span className="status">{item.tag}</span>
                <h3>{item.title}</h3>
                <p className="big">{item.problem}</p>
                <p><b>Proposed solution:</b> {item.solution}</p>
                <p><b>What you receive:</b> {item.receives}</p>
                <ul className="capabilities" aria-label="Relevant capabilities">
                  {item.capabilities.map((cap) => <li key={cap}>{cap}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <section id="concepts">
          <h2>Selected Concepts</h2>
          <p className="solutions-note">Exploring what&apos;s possible through thoughtful design, modern engineering and technology.</p>
          <SelectedConcepts />
        </section>

        <section id="who">
          <h2>Who we help</h2>
          <dl className="who">{audiences.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
        </section>

        <section id="why" className="paper">
          <h2>Why WebFlex</h2>
          <dl className="why-grid">
            {whyWebFlex.map(([title, desc]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{desc}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="process" className="lime">
          <h2>From first conversation to delivery</h2>
          <ol className="steps">{steps.map(([a, b]) => <li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ol>
        </section>

        <section id="about" className="about">
          <h2><i>Technology without boundaries.</i> Solutions without limitations.</h2>
          <div>
            <p>WebFlex is a digital solutions company founded by Hanshal Bobate, who leads the technical architecture and delivery. His background spans AI and machine learning, business automation, web engineering, and custom software.</p>
            <p>We start with your business need, then choose the technology. When a challenge calls for new territory, we research and validate it before we commit.</p>
          </div>
        </section>

        <section id="contact" className="paper contact">
          <div>
            <h2>Tell us your challenge</h2>
            <p>A rough description is enough. We can work out the technology together.</p>
          </div>
          <div><Contact /></div>
        </section>
      </main>
      <footer><strong>WebFlex</strong><span>From ideas to impact.</span></footer>
    </>
  );
}
