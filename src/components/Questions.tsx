import { Query } from "@lucasmarkes/hairline/react";
import { questions } from "@/content";

/** Native details: it works without JavaScript, and the shared name keeps one answer open at a time. */
export function Questions() {
  return (
    <section id="questions" className="page grid gap-6 py-8 md:py-12 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-5">
        <h2 className="heading">Questions and answers</h2>
        <Query aria-hidden="true" className="mx-auto w-full max-w-[260px] lg:mx-0 lg:-mb-8 lg:max-w-[380px]" />
      </div>
      <div className="self-start border-t border-line lg:col-span-7">
        {questions.map(({ q, a }, i) => (
          <details key={q} name="questions" open={i === 0} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-sm py-5 text-lg leading-snug font-medium tracking-tight text-muted transition-[color,padding] group-open:text-text hover:text-text hover:pl-2 active:text-muted md:text-xl [&::-webkit-details-marker]:hidden">
              {q}
              <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" className="shrink-0">
                <path d="M3 10h14" />
                <path d="M10 3v14" className="origin-center transition-transform duration-200 group-open:scale-y-0" />
              </svg>
            </summary>
            <p className="max-w-[58ch] pb-6 text-muted">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
