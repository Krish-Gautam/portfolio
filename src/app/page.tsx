import { day, name, nav } from "@/content";
import { clockText } from "@/scene/palette";
import { Scene } from "@/scene/Scene";

export default function Home() {
  return (
    <>
      <header className="header fixed inset-x-0 top-0 z-3 flex items-center justify-between gap-5 px-[clamp(18px,4.5vw,64px)] pt-3 pb-7 text-base font-bold min-[860px]:pt-4.5 min-[860px]:pb-8.5 min-[860px]:text-[19px]">
        <a href="#hi" className="py-1.5 underline-offset-[.3em] hover:underline">
          {name}
        </a>
        <nav aria-label="Main" className="flex items-center gap-[clamp(14px,2.2vw,30px)]">
          {nav.map(({ label, to }) => (
            <a
              key={to}
              href={`#${to}`}
              className={`py-1.5 underline-offset-[.3em] hover:underline ${to === "stack" ? "max-[859.98px]:hidden" : ""}`}
            >
              {label}
            </a>
          ))}
          <span id="clock" aria-hidden="true" className="min-w-[5.6em] py-1.5 text-right tabular-nums">
            {clockText(day[0].hour)}
          </span>
        </nav>
      </header>
      <Scene />
      <main className="relative z-1">
        {day.map(({ id, time, hour }) => (
          <section
            key={id}
            id={id}
            data-time={time}
            data-hour={hour}
            className="mb-[55vh] min-h-svh last:mb-0 max-[859.98px]:mb-[45vh]"
          />
        ))}
      </main>
    </>
  );
}
