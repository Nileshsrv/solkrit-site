import { BentoCard } from '../components/BentoCard';
import { SectionHead } from '../components/SectionHead';
import { about } from '../content/site';

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHead id="about-title" index={about.index} label={about.title} />
        <div className="grid">
          <BentoCard label="Solkrit" index="01.1" span={5} className="about__lead">
            <p className="lead">{about.lead}</p>
          </BentoCard>
          <BentoCard label="Why one team" index="01.2" span={7}>
            <p className="about__body">{about.body}</p>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
