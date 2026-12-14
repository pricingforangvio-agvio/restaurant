import { useRef } from 'react';
import {
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { gsap, useGSAP, isReducedMotion } from '../animations/gsapConfig';
import { RESTAURANT_CONFIG } from '../data/restaurant';

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const { brand, contact, social } = RESTAURANT_CONFIG;

  const whatsappUrl = contact.whatsappNumber
    ? `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
        contact.whatsappPrefill
      )}`
    : null;

  useGSAP(
    () => {
      if (isReducedMotion()) return;

      gsap.from('.contact-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.from('.contact-map-reveal', {
        scale: 0.96,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-[#F4E8D3] text-[#302117] py-20 lg:py-28 border-t border-[#C49A54]/30"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left: Verified Contact & Hours Card */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-[#FFF5E8]/75 border border-[#C49A54]/45 p-7 sm:p-10">
            <div className="space-y-4">
              <div className="contact-stagger flex items-center gap-3">
                <span className="h-px w-8 bg-[#8B281E]" />
                <span className="text-xs uppercase tracking-[0.26em] text-[#8B281E] font-medium">
                  Visit & Connect
                </span>
              </div>

              <h2 className="contact-stagger font-display text-3xl sm:text-4xl font-semibold text-[#302117]">
                Location & Hours
              </h2>

              <p className="contact-stagger font-tamil text-sm font-medium text-[#8B281E]">
                {brand.tamilName}
              </p>
              <p className="contact-stagger text-xs uppercase tracking-[0.2em] text-[#302117]/70">
                {brand.englishName}
              </p>
            </div>

            <div className="space-y-6 text-sm">
              {/* Address */}
              <div className="contact-stagger flex items-start gap-4">
                <MapPin className="h-5 w-5 text-[#8B281E] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#302117]/60">
                    Address
                  </p>
                  {contact.addressLines.map((line, i) => (
                    <p key={i} className="text-[#302117] font-medium mt-0.5">
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              {/* Phone */}
              <div className="contact-stagger flex items-start gap-4">
                <Phone className="h-5 w-5 text-[#8B281E] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#302117]/60">
                    Telephone
                  </p>
                  <a
                    href={contact.phoneHref}
                    className="text-[#302117] font-medium hover:text-[#8B281E] transition-colors mt-0.5 inline-block"
                  >
                    {contact.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* Business Hours */}
              <div className="contact-stagger flex items-start gap-4">
                <Clock className="h-5 w-5 text-[#8B281E] shrink-0 mt-0.5" />
                <div className="w-full">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#302117]/60">
                    Business Hours
                  </p>
                  <div className="mt-1.5 space-y-1.5">
                    {contact.hours.map((slot) => (
                      <div
                        key={slot.label}
                        className="flex items-center justify-between gap-4 border-b border-[#302117]/10 pb-1"
                      >
                        <span className="text-[#302117]/80">{slot.label}</span>
                        <span className="font-medium text-[#302117]">
                          {slot.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons & Socials */}
            <div className="contact-stagger pt-2 space-y-4">
              <div className="flex flex-wrap gap-3">
                {contact.googleMapsDirectionsUrl ? (
                  <a
                    href={contact.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#24170F] text-[#FFF5E8] text-xs uppercase tracking-[0.18em] hover:bg-[#302117] transition-all duration-300 hover:scale-[1.02]"
                  >
                    <Navigation className="h-4 w-4 text-[#C49A54]" />
                    <span>Get Directions</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 px-5 py-3 bg-[#24170F]/85 text-[#FFF5E8] text-xs uppercase tracking-[0.18em]">
                    <Navigation className="h-4 w-4 text-[#C49A54]" />
                    <span>Directions (Add Map URL)</span>
                  </span>
                )}

                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#8B281E] text-[#FFF5E8] text-xs uppercase tracking-[0.18em] hover:bg-[#a13024] transition-all duration-300 hover:scale-[1.02]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 px-5 py-3 border border-[#8B281E]/50 text-[#8B281E] text-xs uppercase tracking-[0.18em]">
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp (Update Config)</span>
                  </span>
                )}
              </div>

              {(social.instagram || social.facebook || social.youtube) && (
                <div className="flex items-center gap-3 pt-2">
                  {social.instagram && (
                    <a
                      href={social.instagram}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Instagram"
                      className="h-9 px-3 inline-flex items-center justify-center border border-[#C49A54]/60 text-xs uppercase tracking-[0.14em] text-[#302117] hover:bg-[#24170F] hover:text-[#FFF5E8] transition-colors"
                    >
                      Instagram
                    </a>
                  )}
                  {social.facebook && (
                    <a
                      href={social.facebook}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Facebook"
                      className="h-9 px-3 inline-flex items-center justify-center border border-[#C49A54]/60 text-xs uppercase tracking-[0.14em] text-[#302117] hover:bg-[#24170F] hover:text-[#FFF5E8] transition-colors"
                    >
                      Facebook
                    </a>
                  )}
                  {social.youtube && (
                    <a
                      href={social.youtube}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="YouTube"
                      className="h-9 px-3 inline-flex items-center justify-center border border-[#C49A54]/60 text-xs uppercase tracking-[0.14em] text-[#302117] hover:bg-[#24170F] hover:text-[#FFF5E8] transition-colors"
                    >
                      YouTube
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right: Google Maps Integration Container */}
          <div className="contact-map-reveal lg:col-span-7 relative min-h-[380px] lg:min-h-[520px] bg-[#24170F] border border-[#C49A54]/50 overflow-hidden flex items-center justify-center">
            {contact.googleMapsEmbedUrl ? (
              <iframe
                title="Hotel Sree Saravana Bhavan Classic Location Map"
                src={contact.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full min-h-[380px] border-0"
                allowFullScreen
              />
            ) : (
              <div className="p-8 sm:p-12 text-center max-w-md space-y-4 text-[#FFF5E8]">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#C49A54]/50 text-[#C49A54]">
                  <MapPin className="h-6 w-6" />
                </div>
                <p className="text-xs uppercase tracking-[0.24em] text-[#C49A54]">
                  Google Maps Integration Ready
                </p>
                <h3 className="font-display text-2xl">
                  {brand.shortEnglish}
                </h3>
                <p className="text-sm text-[#FFF5E8]/70 leading-relaxed">
                  Add your verified Google Maps embed URL, street address,
                  telephone number, and WhatsApp link inside{' '}
                  <code className="text-[#DFBD7E]">src/data/restaurant.ts</code>{' '}
                  to activate the live interactive map.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
