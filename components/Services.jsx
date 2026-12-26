import ServiceCards from './ServiceCards';
import { heading } from './ui';

export default function Services() {
  return (
    <section id="services" className="bg-black py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <h2 className={heading}>What we do</h2>
        <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-paper/70">
          Two ways we help founders, podcasters and experts launch, grow and scale their content.
        </p>
        <div className="mt-10">
          <ServiceCards />
        </div>
      </div>
    </section>
  );
}
