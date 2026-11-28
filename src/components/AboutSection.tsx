import { ArrowRight } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { Reveal } from './Reveal';
import { ResilientImage } from './ResilientImage';

const HIGHLIGHTS = [
  {
    number: '01',
    title: 'Freshly Crafted Cuisine',
    text: 'Every starter, biryani, handi curry, and wok-tossed favorite is prepared fresh to order with aromatic whole spices.',
  },
  {
    number: '02',
    title: 'Inviting Garden & Dining Hall',
    text: 'Begin with a serene garden stone walkway leading into plush, high-backed family booths designed for relaxed conversation.',
  },
  {
    number: '03',
    title: 'Heartfelt Hospitality',
    text: 'Whether an everyday family dinner or a milestone birthday celebration, our desk welcomes every table with personal care.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 bg-[#F8F5ED] py-20 md:py-28 border-b border-[#E6DEC8]"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Curated Exterior & Interior Visual Composition */}
          <Reveal className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 sm:gap-5 items-stretch">
              <figure className="col-span-12 overflow-hidden rounded border border-[#E6DEC8] bg-white p-2 shadow-[0_12px_32px_rgba(18,61,50,0.06)]">
                <div className="overflow-hidden rounded-[2px]">
                  <ResilientImage
                    src="/assets/olive/interior-main-dining.jpg"
                    alt="Spacious main dining room inside Olive Garden Restaurant with comfortable cushioned booth seating"
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </figure>

              <figure className="col-span-6 overflow-hidden rounded border border-[#E6DEC8] bg-white p-1.5 shadow-[0_8px_24px_rgba(18,61,50,0.05)]">
                <div className="overflow-hidden rounded-[2px]">
                  <ResilientImage
                    src="/assets/olive/exterior-garden.jpg"
                    alt="Manicured green hedges and stone stepping walkway welcoming guests to Olive Garden Restaurant"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                  />
                </div>
              </figure>

              <figure className="col-span-6 overflow-hidden rounded border border-[#E6DEC8] bg-white p-1.5 shadow-[0_8px_24px_rgba(18,61,50,0.05)]">
                <div className="overflow-hidden rounded-[2px]">
                  <ResilientImage
                    src="/assets/olive/interior-ambience.jpg"
                    alt="Warm evening lighting and cozy booth seating inside Olive Garden Restaurant"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                  />
                </div>
              </figure>
            </div>
          </Reveal>

          {/* Right: Editorial Brand Story & Hospitality Pillars */}
          <Reveal delayMs={90} className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#C6A15B]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6A2B]">
                Our Story
              </p>
            </div>

            <h2 className="mt-3.5 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-tight text-[#123D32]">
              A Local Sanctuary Built for Memorable Dining
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#242424]/85">
              At <span className="font-semibold text-[#123D32]">{RESTAURANT_INFO.name}</span>, hospitality begins the moment you stroll across our green garden pathway. Created as an independent neighborhood destination for families and friends, we unite the warmth of traditional Indian dining with vibrant Indo-Chinese craftsmanship.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#242424]/80">
              From fragrant slow-cooked biryanis and rich handi curries to sizzling tandoor starters and chilled house beverages, every dish is plated with generosity, consistency, and care.
            </p>

            {/* Editorial Numbered Highlights */}
            <div className="mt-8 space-y-5 border-t border-[#E6DEC8] pt-7">
              {HIGHLIGHTS.map((item) => (
                <div key={item.number} className="flex items-start gap-4">
                  <span className="font-serif text-lg font-semibold text-[#8C6A2B] tabular-nums pt-0.5 shrink-0">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[#123D32]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#242424]/75">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#specials"
                className="inline-flex min-h-[46px] items-center gap-2 rounded bg-[#123D32] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0C2B23]"
              >
                <span>Discover Chef&apos;s Specials</span>
                <ArrowRight className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
              </a>
              <a
                href="#gallery"
                className="inline-flex min-h-[46px] items-center gap-2 rounded border border-[#123D32]/25 bg-white px-5 py-3 text-sm font-semibold text-[#123D32] transition-colors hover:border-[#C6A15B]"
              >
                <span>View Dining Gallery</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
