import Image from "next/image";
import { ArrowUpRight, Award } from "@/components/ui/icons";
import { Tilt } from "@/components/motion/tilt";
import { ACHIEVEMENTS, FOUNDER } from "@/lib/people";
import { cn } from "@/lib/utils";

/** Sits beside the founder card: the award photos on a navy card, at the photos' natural shape. */
export function AchievementCard({ className }: { className?: string }) {
  return (
    <article className={cn("group", className)} aria-labelledby="achievements-title">
      <Tilt max={6} className="rounded-[var(--radius-xl)]">
        <div
          className="navy relative isolate flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-white/10 p-6 shadow-[var(--shadow-lift)] md:p-8"
          style={{ background: "linear-gradient(150deg,#081b3a 0%,#0d2550 60%,#173f8f 135%)" }}
        >
          <p className="flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.2em] text-[#7dd3fc]">
            <Award className="h-4 w-4" aria-hidden /> Achievements
          </p>
          <h3 id="achievements-title" className="mt-3 font-serif text-[clamp(1.7rem,3vw,2.6rem)] leading-[1.05] text-white">
            {ACHIEVEMENTS.title}
          </h3>
          <div className="relative mt-6 overflow-hidden rounded-2xl border border-white/15 bg-black" style={{ aspectRatio: `${ACHIEVEMENTS.photo.width} / ${ACHIEVEMENTS.photo.height}` }}>
            <Image
              src={ACHIEVEMENTS.photo}
              alt={ACHIEVEMENTS.alt}
              fill
              placeholder="blur"
              quality={75}
              sizes="(min-width: 1360px) 560px, (min-width: 768px) 42vw, 86vw"
              className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
            />
          </div>
          <p className="mt-5 text-[0.98rem] leading-relaxed text-[#c7d5ea]">{ACHIEVEMENTS.lead}</p>
        </div>
      </Tilt>
      <p className="mt-6 max-w-lg text-[1.02rem] leading-relaxed text-ink-soft">
        Follow {FOUNDER.name.split(" ")[0]}&rsquo;s work and milestones on LinkedIn.
      </p>
      <a
        href={FOUNDER.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="link-underline mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent-text)]"
      >
        {FOUNDER.name} on LinkedIn <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
      </a>
    </article>
  );
}
