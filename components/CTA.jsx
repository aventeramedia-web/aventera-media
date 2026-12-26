import CallCircuit from './CallCircuit';
import { calendly, primaryButton } from './ui';

const defaultText =
  'Book a 30-minute call. We’ll look at what you’ve got and tell you exactly where we’d start.';

export default function CTA({ title = 'Let’s make the next recording count.', text = defaultText }) {
  return (
    <section id="contact" className="relative bg-black py-24 md:py-32">
      <CallCircuit />
      <div className="relative mx-auto max-w-6xl px-6 text-center md:px-10">
        <h2 className="mx-auto max-w-2xl text-balance text-4xl font-heading font-semibold leading-[1.1] tracking-[-0.025em] text-paper md:text-5xl">
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-md text-[17px] leading-relaxed text-paper/75">{text}</p>
        <a href={calendly} target="_blank" rel="noopener noreferrer" className={`${primaryButton} mt-8`}>
          Book a call
        </a>
      </div>
    </section>
  );
}
