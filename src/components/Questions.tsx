import { questions } from "@/content";

/** Native details: it works without JavaScript, and the shared name keeps one answer open at a time. */
export function Questions() {
  return (
    <section id="questions" className="page pt-20 pb-20 md:pt-28 md:pb-28">
      <h2 className="heading">Questions and answers</h2>
      <div className="mt-8 border-t border-line md:mt-14">
        {questions.map(({ q, a }, i) => (
          <details key={q} name="questions" open={i === 0} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-sm py-6 text-[21px] leading-snug font-medium tracking-tight text-muted transition-colors group-open:text-text hover:text-text active:text-muted md:py-8 md:text-[32px] [&::-webkit-details-marker]:hidden">
              {q}
              <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" className="shrink-0">
                <path d="M3 10h14" />
                <path d="M10 3v14" className="origin-center transition-transform duration-200 group-open:scale-y-0" />
              </svg>
            </summary>
            <p className="max-w-[58ch] pb-8 text-lg text-muted md:pb-10 md:text-xl">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
