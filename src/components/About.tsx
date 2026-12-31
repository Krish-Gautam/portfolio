import { Elevator } from "@lucasmarkes/hairline/react";
import { about } from "@/content";

export function About() {
  return (
    <section id="about" className="page grid gap-6 py-8 md:py-12 lg:grid-cols-12 lg:items-center lg:gap-8">
      <div className="lg:col-span-6">
        <h2 className="heading">{about.heading}</h2>
        <p className="mt-5 text-lg leading-relaxed text-pretty md:text-xl">{about.body}</p>
        <dl className="mt-8 border-t border-line">
          {about.rows.map(({ what, where, when, href }) => (
            <div key={what} className="border-b border-line py-5">
              <dt className="font-medium">{what}</dt>
              <dd className="flex justify-between gap-6 text-muted">
                {href ? (
                  <a href={href} className="rounded-sm underline decoration-line-strong underline-offset-[5px] transition-colors hover:text-text hover:decoration-orange active:text-muted">
                    {where}
                  </a>
                ) : (
                  where
                )}
                {when && <span className="shrink-0 tabular-nums">{when}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <Elevator aria-hidden="true" className="mx-auto -my-6 w-full max-w-[600px] lg:-my-14 lg:col-span-6" />
    </section>
  );
}
