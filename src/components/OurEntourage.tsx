import { Expand } from 'lucide-react';
import BotanicalDivider from './BotanicalDivider';
import { ENTOURAGE_SECTIONS, PRENUP_GALLERY } from '../data/weddingData';

interface OurEntourageProps {
  onOpenPhoto?: (index: number) => void;
}

export default function OurEntourage({ onOpenPhoto }: OurEntourageProps) {
  const bannerPhoto = PRENUP_GALLERY[2];

  return (
    <section id="entourage" className="py-20 px-4 bg-section-cream">
      <div className="max-w-6xl mx-auto">
        {/* Scenic Prenup Opener Banner (Jake & Abi inspired arrangement) */}
        <div
          onClick={() => onOpenPhoto?.(2)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenPhoto?.(2);
            }
          }}
          className="group relative max-w-4xl mx-auto mb-14 rounded-2xl overflow-hidden shadow-[var(--shadow-elevated)] border border-sage-light cursor-pointer"
          aria-label={`View photo: ${bannerPhoto.caption}`}
        >
          <div className="relative h-56 sm:h-72 md:h-80 w-full overflow-hidden">
            <img
              src={bannerPhoto.src}
              alt={bannerPhoto.alt}
              className="w-full h-full object-cover object-[55%_48%] transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#14261c]/45 via-transparent to-transparent" />
            <div className="absolute bottom-3 right-3 bg-black/50 backdrop-blur-sm text-white/95 text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
              <Expand className="w-3.5 h-3.5" />
              <span>{bannerPhoto.caption}</span>
            </div>
          </div>
        </div>

        <div className="text-center mb-16">
          <h2 className="font-script text-5xl md:text-6xl text-primary mb-4">
            Our Entourage
          </h2>
          <BotanicalDivider className="w-40 mx-auto mb-4 opacity-70" />
          <p className="text-muted-foreground font-serif text-lg">
            The special people who will witness and bless our union
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(ENTOURAGE_SECTIONS).map(([title, names]) => (
            <div key={title} className="card-garden rounded-2xl p-6 text-center">
              <h3 className="font-serif text-lg text-primary mb-4 pb-2 border-b border-sage-light">
                {title}
              </h3>
              <ul className="space-y-2">
                {names.map((person, idx) => (
                  <li key={idx} className="text-foreground font-sans">
                    {person}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
