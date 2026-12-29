import { RevealHeading } from '@/components/reveal-heading';

/** Centred section header: small label, heading with a blue word, one line below. */
export function SectionHeader({ label, segments, sub }: { label: string; segments: { text: string; accent?: boolean }[]; sub?: string }) {
  return (
    <div className="text-center mb-10 sm:mb-12">
      <p className="label-overline mb-4">{label}</p>
      <RevealHeading style={{ color: 'rgba(255,255,255,0.92)' }} segments={segments} />
      {sub && <p className="mt-5 max-w-lg mx-auto text-base font-light" style={{ color: 'rgba(255,255,255,0.55)', lineHeight: 1.7 }}>{sub}</p>}
    </div>
  );
}

/** Splits a plain title so its end gets the blue accent: one word, or two if the last is short. */
export function accentLastWord(title: string) {
  let cut = title.lastIndexOf(' ');
  if (cut > 0 && title.length - cut - 1 <= 4) cut = title.lastIndexOf(' ', cut - 1);
  return cut < 0 ? [{ text: title }] : [{ text: title.slice(0, cut + 1) }, { text: title.slice(cut + 1), accent: true }];
}
