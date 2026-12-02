import { SectionHead } from '../components/SectionHead';
import { Timeline } from '../components/Timeline';
import { process } from '../content/site';

export function Process() {
  return (
    <section id="process" className="section" aria-labelledby="process-title">
      <div className="container">
        <SectionHead id="process-title" index={process.index} label={process.title} />
        <Timeline steps={process.steps} />
        <p className="process__closing" data-reveal>
          <span className="status-dot" aria-hidden="true" />
          {process.closing}
        </p>
      </div>
    </section>
  );
}
