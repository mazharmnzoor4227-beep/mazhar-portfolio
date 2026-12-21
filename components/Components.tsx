import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const items = [
  { name: 'Hero Sections', note: 'Big type, motion, photo' },
  { name: 'Buttons & CTAs', note: 'Pills, arrows, hover states' },
  { name: 'Product Cards', note: 'Store grids, prices, badges' },
  { name: 'Navigation', note: 'Headers, menus, drawers' },
  { name: 'Forms & Checkout', note: 'COD, cart, order flow' },
  { name: 'Sliders & Rails', note: 'Hanger rail, galleries' },
  { name: 'Scroll Animation', note: 'Ink line, reveals, parallax' },
  { name: 'App UI Kits', note: 'Chat, agents, dashboards' },
];

export default function Components() {
  return (
    <section id="components" className="relative py-[clamp(32px,4.5vw,72px)]">
      <div className="ink-wrap" data-thread-lane="true">
        <SectionHeading small="design" big="PARTS" />
        <Reveal delay={60}>
          <p className="mx-auto mt-10 max-w-xl text-center font-serif-accent text-[clamp(1.15rem,2vw,1.5rem)] italic leading-snug text-(--i-ink)/80">
            My own component library, built from real projects — ready to drop into your app or website.
          </p>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-4 md:mt-16 md:grid-cols-4 md:gap-6">
          {items.map((c, i) => (
            <Reveal key={c.name} delay={i * 50}>
              <div className="group h-full rounded-[12px] border border-(--i-ink)/15 p-5 transition-colors hover:border-(--i-ink)/45">
                <p className="font-script text-[19px] leading-none text-(--i-ink)/55">no. {String(i + 1).padStart(2, '0')}</p>
                <h3 className="ink-display mt-3 text-[clamp(1.05rem,2.6vw,1.5rem)] uppercase leading-[0.95]">{c.name}</h3>
                <p className="mt-2 font-body text-[11px] leading-relaxed text-(--i-ink)/55">{c.note}</p>
                <span className="mt-4 block h-px w-full bg-(--i-ink)/15 transition-all duration-500 group-hover:bg-(--i-ink)/60" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
