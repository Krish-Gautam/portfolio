import { about } from "@/content";

export function About() {
  return (
    <section id="about" className="page pt-24 pb-20 md:pt-36 md:pb-28">
      <h2 className="heading">{about.heading}</h2>
      <div className="mt-6 grid gap-10 md:mt-8 lg:grid-cols-12 lg:gap-8">
        <p className="text-lg leading-relaxed text-pretty md:text-xl lg:col-span-6">{about.body}</p>
        <dl className="self-start border-t border-line lg:col-span-5 lg:col-start-8">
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
    </section>
  );
}
