import BotanicalDivider from './BotanicalDivider';
import SectionPhotoBackdrop from './SectionPhotoBackdrop';
import { ENTOURAGE_SECTIONS } from '../data/weddingData';

const PARENT_KEYS = ['Parents of the Groom', 'Parents of the Bride'] as const;
const SECONDARY_SPONSOR_KEYS = ['Candle Sponsors', 'Cord Sponsors', 'Veil Sponsors'] as const;
const PARTY_KEYS = ['Groomsmen', 'Bridesmaids'] as const;
const BEARER_KEYS = ['Flower Girl', 'Ring Bearer', 'Aras / Coin Bearer', 'Bible Bearer'] as const;

export default function OurEntourage() {
  const principalSponsors = ENTOURAGE_SECTIONS['Principal Sponsors'] ?? [];

  return (
    <section id="entourage" className="relative overflow-hidden py-20 px-4 bg-section-cream">
      <SectionPhotoBackdrop
        src="/images/prenup-piggyback.jpg"
        variant="cream"
        objectPosition="object-[50%_24%]"
        imageOpacityClass="opacity-65"
      />
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-script text-5xl md:text-6xl text-primary mb-4 drop-shadow-[0_1px_10px_rgba(255,255,255,0.95)]">
            Our Entourage
          </h2>
          <BotanicalDivider className="w-40 mx-auto mb-4 opacity-80" />
          <p className="text-foreground/85 font-serif text-lg drop-shadow-[0_1px_8px_rgba(255,255,255,0.9)]">
            The special people who will witness and bless our union
          </p>
        </div>

        <div className="space-y-6">
          {/* Parents */}
          <div className="grid md:grid-cols-2 gap-6">
            {PARENT_KEYS.map((title) => (
              <div key={title} className="card-garden rounded-2xl p-6 text-center">
                <h3 className="font-serif text-lg text-primary mb-4 pb-2 border-b border-sage-light">
                  {title}
                </h3>
                <ul className="space-y-2">
                  {(ENTOURAGE_SECTIONS[title] ?? []).map((person, idx) => (
                    <li key={idx} className="text-foreground font-sans">
                      {person}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Principal Sponsors */}
          <div className="card-garden rounded-2xl p-6 sm:p-8 text-center">
            <h3 className="font-serif text-lg text-primary mb-5 pb-2 border-b border-sage-light max-w-md mx-auto">
              Principal Sponsors
            </h3>
            <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
              <ul className="space-y-2.5">
                {principalSponsors
                  .filter((_, idx) => idx % 2 === 0)
                  .map((person, idx) => (
                    <li key={idx} className="text-foreground font-sans">
                      {person}
                    </li>
                  ))}
              </ul>
              <ul className="space-y-2.5">
                {principalSponsors
                  .filter((_, idx) => idx % 2 === 1)
                  .map((person, idx) => (
                    <li key={idx} className="text-foreground font-sans">
                      {person}
                    </li>
                  ))}
              </ul>
            </div>
          </div>

          {/* Secondary Sponsors: Candle, Cord, Veil */}
          <div className="grid md:grid-cols-3 gap-6">
            {SECONDARY_SPONSOR_KEYS.map((title) => (
              <div key={title} className="card-garden rounded-2xl p-6 text-center">
                <h3 className="font-serif text-lg text-primary mb-4 pb-2 border-b border-sage-light">
                  {title}
                </h3>
                <ul className="space-y-2">
                  {(ENTOURAGE_SECTIONS[title] ?? []).map((person, idx) => (
                    <li key={idx} className="text-foreground font-sans">
                      {person}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Groomsmen & Bridesmaids */}
          <div className="grid md:grid-cols-2 gap-6">
            {PARTY_KEYS.map((title) => (
              <div key={title} className="card-garden rounded-2xl p-6 text-center">
                <h3 className="font-serif text-lg text-primary mb-4 pb-2 border-b border-sage-light">
                  {title}
                </h3>
                <ul className="space-y-2">
                  {(ENTOURAGE_SECTIONS[title] ?? []).map((person, idx) => (
                    <li key={idx} className="text-foreground font-sans">
                      {person}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bearers & Flower Girl */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BEARER_KEYS.map((title) => (
              <div key={title} className="card-garden rounded-2xl p-6 text-center">
                <h3 className="font-serif text-lg text-primary mb-4 pb-2 border-b border-sage-light">
                  {title}
                </h3>
                <ul className="space-y-2">
                  {(ENTOURAGE_SECTIONS[title] ?? []).map((person, idx) => (
                    <li key={idx} className="text-foreground font-sans">
                      {person}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
