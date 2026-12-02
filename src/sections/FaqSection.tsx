import { Faq } from '../components/Faq';
import { SectionHead } from '../components/SectionHead';
import { faq } from '../content/site';

export function FaqSection() {
  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className="container">
        <SectionHead id="faq-title" index={faq.index} label={faq.title} />
        <Faq items={faq.items} />
      </div>
    </section>
  );
}
