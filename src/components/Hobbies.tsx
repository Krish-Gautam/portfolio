import { hobbies } from "@/content";
import { AimTest } from "./AimTest";
import { ChessPuzzle } from "./ChessPuzzle";

const tile = "flex flex-col rounded-lg border border-line bg-raised p-5 sm:p-8";

export function Hobbies() {
  const { chess, shooters, favourites } = hobbies;
  return (
    <section id="hobbies" className="page pt-20 pb-20 md:pt-28 md:pb-28">
      <h2 className="heading">{hobbies.heading}</h2>
      <div className="mt-8 grid gap-4 md:mt-14 lg:grid-cols-12">
        <div className={`${tile} lg:col-span-7`}>
          <h3 className="text-2xl font-medium tracking-tight">{chess.name}</h3>
          <p className="mt-1 mb-7 text-muted">{chess.line}</p>
          <ChessPuzzle />
        </div>
        <div className={`${tile} lg:col-span-5`}>
          <h3 className="text-2xl font-medium tracking-tight">{shooters.name}</h3>
          <p className="mt-1 mb-7 text-balance text-muted">{shooters.line}</p>
          <AimTest />
        </div>
        {favourites.map(({ name, line, favourite }) => (
          <div key={name} className={`${tile} justify-between gap-12 lg:col-span-6 lg:min-h-[340px]`}>
            <div>
              <h3 className="text-2xl font-medium tracking-tight">{name}</h3>
              <p className="mt-1 text-muted">{line}</p>
            </div>
            <p className="text-[clamp(44px,6.2vw,92px)] leading-[.92] font-bold tracking-[-.04em] text-balance">{favourite}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
