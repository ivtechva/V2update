import { Images } from 'lucide-react';
import { PRENUP_GALLERY, WEDDING_DETAILS } from '../data/weddingData';

interface SeeYouThereBannerProps {
  onOpenGallery: (index: number) => void;
}

export default function SeeYouThereBanner({ onOpenGallery }: SeeYouThereBannerProps) {
  const bannerPhoto = PRENUP_GALLERY[4];

  return (
    <section className="py-16 px-4 bg-section-sage">
      <div className="max-w-5xl mx-auto">
        <div
          onClick={() => onOpenGallery(4)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenGallery(4);
            }
          }}
          className="group relative rounded-2xl overflow-hidden shadow-[var(--shadow-elevated)] border border-sage-light cursor-pointer"
          aria-label="See you there — open engagement photoshoot gallery"
        >
          <div className="relative h-72 sm:h-96 md:h-[430px] w-full overflow-hidden">
            <img
              src={bannerPhoto.src}
              alt={bannerPhoto.alt}
              className="w-full h-full object-cover object-[70%_25%] transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#14261c]/85 via-[#14261c]/45 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#14261c]/65 to-transparent sm:hidden" />

            <div className="absolute inset-0 flex flex-col justify-end sm:justify-center p-6 sm:p-12 md:p-16 text-left max-w-xl">
              <p className="text-sage-light font-serif text-xs sm:text-sm uppercase tracking-[0.25em] mb-2">
                {WEDDING_DETAILS.date.formatted}
              </p>
              <h2 className="font-script text-5xl sm:text-6xl md:text-7xl text-warm-white drop-shadow-md mb-3">
                See you there!
              </h2>
              <p className="text-warm-white/90 font-serif text-base sm:text-lg leading-relaxed mb-5 max-w-sm">
                We cannot wait to share this magical garden celebration with everyone we love.
              </p>
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-warm-white/90 text-foreground text-xs font-sans font-medium tracking-wide shadow-md group-hover:bg-warm-white transition-colors">
                  <Images className="w-3.5 h-3.5 text-primary" />
                  <span>View Prenup Photos ({PRENUP_GALLERY.length})</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
