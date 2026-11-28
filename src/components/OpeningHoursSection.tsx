import { useEffect, useState } from 'react';
import { Clock, MessageCircle, Phone } from 'lucide-react';
import { useRestaurantData } from '../context/RestaurantDataContext';
import { formatTime12h, getCurrentOpenStatus } from '../utils/hours';
import { Reveal } from './Reveal';

export function OpeningHoursSection() {
  const { settings } = useRestaurantData();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const status = getCurrentOpenStatus(
    settings.openingHours,
    settings.hoursConfigured,
    now
  );

  return (
    <section
      id="hours"
      className="scroll-mt-24 bg-[#F8F5ED] py-20 md:py-24 border-b border-[#E6DEC8]"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Status Card */}
          <Reveal className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#C6A15B]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6A2B]">
                Opening Hours
              </p>
            </div>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold leading-[1.14] tracking-tight text-[#123D32]">
              Plan Your Visit With Us
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#242424]/80">
              Join us for relaxed family lunches, evening starters, and celebratory dinners. Call or message our desk ahead for holiday timings or large group tables.
            </p>

            {/* Live Status Card */}
            <div
              data-testid="opening-hours-status"
              className="mt-7 rounded border border-[#E6DEC8] bg-white p-6 shadow-[0_8px_24px_rgba(18,61,50,0.05)]"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#123D32] text-[#C6A15B]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 rounded-full ${
                        status.state === 'open'
                          ? 'bg-[#123D32]'
                          : 'bg-[#C6A15B]'
                      }`}
                    />
                    <p className="text-sm font-bold text-[#123D32]">
                      {status.label}
                    </p>
                  </div>
                  <p className="mt-1 text-sm text-[#242424]/75">
                    {status.detail}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={`tel:+${settings.phoneDigits}`}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded bg-[#123D32] px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#0C2B23]"
                >
                  <Phone className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                  <span>Call {settings.phoneDisplay}</span>
                </a>
                <a
                  href={settings.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded border border-[#123D32] bg-[#F8F5ED] px-4 py-2.5 text-sm font-semibold text-[#123D32] whitespace-nowrap transition-colors hover:bg-[#123D32] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Confirm Hours</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Weekly Timetable */}
          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="overflow-hidden rounded border border-[#E6DEC8] bg-white shadow-[0_8px_24px_rgba(18,61,50,0.05)]">
              <div className="flex items-center justify-between bg-[#123D32] px-6 py-4 text-white border-b border-[#C6A15B]/35">
                <h3 className="font-serif text-xl font-semibold">
                  Weekly Dining Schedule
                </h3>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E8D2A3]">
                  {settings.hoursConfigured ? 'Verified Hours' : 'Daily Service'}
                </span>
              </div>

              <ul className="divide-y divide-[#EFE9DA]">
                {settings.openingHours.map((entry, idx) => {
                  const isToday = idx === status.todayIndex;
                  return (
                    <li
                      key={entry.day}
                      className={`flex flex-wrap items-center justify-between gap-3 px-6 py-4 ${
                        isToday ? 'bg-[#F8F5ED]' : 'bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`font-semibold text-sm sm:text-base ${
                            isToday ? 'text-[#123D32]' : 'text-[#242424]'
                          }`}
                        >
                          {entry.day}
                        </span>
                        {isToday && (
                          <span className="rounded bg-[#123D32] px-2.5 py-0.5 text-[11px] font-semibold text-[#E8D2A3]">
                            Today
                          </span>
                        )}
                      </div>

                      <div className="text-right">
                        {entry.isOpen ? (
                          <p className="text-sm sm:text-base font-semibold text-[#123D32] tabular-nums">
                            {formatTime12h(entry.openTime)} –{' '}
                            {formatTime12h(entry.closeTime)}
                          </p>
                        ) : (
                          <p className="text-sm font-semibold text-[#8C6A2B]">
                            Closed
                          </p>
                        )}
                        {entry.note && (
                          <p className="text-xs text-[#242424]/60">
                            {entry.note}
                          </p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
