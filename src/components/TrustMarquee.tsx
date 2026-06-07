import { Star } from 'lucide-react';
import { TRUST_TAGS } from '../data';

export default function TrustMarquee() {
  // Duplicate array to guarantee smooth infinite scroll looping
  const duplicatedTags = [...TRUST_TAGS, ...TRUST_TAGS, ...TRUST_TAGS];

  return (
    <div id="trust-marquee" className="relative bg-black py-4 border-b border-[#d4af37]/10 overflow-hidden z-10 select-none">
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black to-transparent z-20 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black to-transparent z-20 pointer-events-none" />
      
      <div className="flex overflow-hidden">
        <div className="animate-marquee flex whitespace-nowrap items-center space-x-12">
          {duplicatedTags.map((tag, i) => (
            <div key={i} className="flex items-center space-x-3">
              <Star className="w-3 h-3 text-[#d4af37] fill-[#d4af37]" />
              <span className="text-sm font-display font-medium tracking-wider text-white uppercase">
                {tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
