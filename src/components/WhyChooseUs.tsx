import { Reveal } from './Reveal';

const PILLARS = [
  {
    index: '01',
    title: 'Freshly Prepared Flavors',
    description:
      'Every starter, curry, biryani, and wok specialty is cooked fresh to order with balanced spices and crisp ingredients.',
  },
  {
    index: '02',
    title: 'Private Booth Comfort',
    description:
      'High-backed cushioned booths and warm evening lighting let families and friends converse in unhurried comfort.',
  },
  {
    index: '03',
    title: 'Garden Entrance & Charm',
    description:
      'Step across manicured hedges and a quiet stone walkway that welcomes guests right from the moment they arrive.',
  },
  {
    index: '04',
    title: 'Seamless Hospitality',
    description:
      'Reserve tables online, send takeaway pre-orders via WhatsApp, or speak directly with our desk at +91 7872216829.',
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-[#123D32] py-20 md:py-24 text-white border-b border-[#C6A15B]/30">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-10 bg-[#C6A15B]" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E8D2A3]">
              The Olive Garden Promise
            </p>
          </div>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold leading-[1.14] tracking-tight text-white">
            Crafted Around Comfort, Quality &amp; Togetherness
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((pillar, idx) => (
            <Reveal
              key={pillar.index}
              delayMs={idx * 70}
              className="rounded border border-[#C6A15B]/30 bg-[#0C2B23]/75 p-6 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-2xl font-semibold text-[#C6A15B] tabular-nums">
                  {pillar.index}
                </span>
                <span className="h-[1px] w-10 bg-[#C6A15B]/45" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-serif text-xl font-semibold text-white">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F8F5ED]/80">
                {pillar.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
