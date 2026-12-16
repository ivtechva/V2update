import { Gift, Heart } from 'lucide-react';
import BotanicalDivider from './BotanicalDivider';
import { GIFT_GUIDE, PRENUP_GALLERY } from '../data/weddingData';

interface GiftGuideProps {
  onOpenPhoto?: (index: number) => void;
}

export default function GiftGuide({ onOpenPhoto }: GiftGuideProps) {
  const accentPhoto = PRENUP_GALLERY[3];

  return (
    <section id="gifts" className="py-20 px-4 bg-section-sage">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-script text-5xl md:text-6xl text-primary mb-4">
          Gift Guide
        </h2>
        <BotanicalDivider />

        <div className="relative mt-6 md:mt-10">
          {/* Tucked Polaroid Accent on Upper-Right Corner (Jake & Abi inspired) */}
          <button
            type="button"
            onClick={() => onOpenPhoto?.(3)}
            className="group mb-6 md:mb-0 md:absolute md:-top-8 md:-right-6 z-20 inline-block bg-warm-white p-2 pb-5 rounded-sm shadow-[var(--shadow-elevated)] border border-sage-light/80 w-36 sm:w-40 rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-300 cursor-pointer"
            aria-label={`View photo: ${accentPhoto.caption}`}
          >
            <div className="aspect-[4/5] w-full overflow-hidden bg-sage-light/30">
              <img
                src={accentPhoto.src}
                alt={accentPhoto.alt}
                className="w-full h-full object-cover object-[50%_18%] group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <p className="mt-1.5 text-center font-script text-sm text-primary/90">
              {accentPhoto.caption}
            </p>
          </button>

          <div className="card-garden rounded-2xl p-8 md:p-12 md:pr-40">
            <div className="w-20 h-20 mx-auto mb-6 bg-sage-light/50 rounded-full flex items-center justify-center">
              <Gift className="w-10 h-10 text-primary" />
            </div>

            <p className="text-foreground font-serif text-xl mb-6 leading-relaxed">
              {GIFT_GUIDE.mainText}
            </p>

            <p className="text-muted-foreground leading-relaxed mb-8">
              {GIFT_GUIDE.subText}
            </p>

            <div className="bg-sage-light/30 rounded-xl p-6 mb-6">
              <p className="text-muted-foreground text-sm italic">
                {GIFT_GUIDE.quote}
              </p>
            </div>

            <div className="flex items-center justify-center gap-2 text-primary">
              <Heart className="w-5 h-5 fill-current" />
              <span className="font-serif">{GIFT_GUIDE.closing}</span>
              <Heart className="w-5 h-5 fill-current" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
