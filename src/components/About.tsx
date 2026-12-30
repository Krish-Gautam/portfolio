import { about } from "@/content";

export function About() {
  return (
    <section id="about" className="page pt-24 pb-20 md:pt-36 md:pb-28">
      <h2 className="heading max-w-[14ch]">{about.heading}</h2>
      <div className="mt-10 grid gap-12 md:mt-16 lg:grid-cols-12 lg:gap-8">
        <p className="text-[24px] leading-[1.35] text-pretty md:text-[34px] lg:col-span-6">{about.body}</p>
        <dl className="self-start border-t border-line lg:col-span-5 lg:col-start-8">
          {about.rows.map(({ what, where, when }) => (
            <div key={what} className="border-b border-line py-5">
              <dt className="text-lg font-medium">{what}</dt>
              <dd className="flex justify-between gap-6 text-muted">
                {where}
                {when && <span className="shrink-0 tabular-nums">{when}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
