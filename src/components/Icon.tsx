const paths = {
  search: "M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10ZM10.7 10.7 14 14",
  out: "M5 11 11 5M6 5h5v5",
  down: "M8 3v10M4 9l4 4 4-4",
  up: "M8 13V3M4 7l4-4 4 4",
  copy: "M6 6h7v7H6zM10 6V3H3v7h3",
  check: "M3 8.5 6.5 12 13 4.5",
  question: "M5.5 6a2.5 2.5 0 1 1 3.6 2.2C8.4 8.6 8 9 8 10M8 12.5v.2",
  skill: "M5.5 4 2 8l3.5 4M10.5 4 14 8l-3.5 4",
  section: "M3 4h10M3 8h10M3 12h6",
  close: "M4 4l8 8M12 4l-8 8",
  github: "M6 14.5v-2.2c-2.8.7-3.4-1.2-3.9-1.6M10 14.5v-2.3c0-.7-.2-1.1-.5-1.4 1.9-.2 3.7-.9 3.7-4a3.1 3.1 0 0 0-.9-2.2 2.9 2.9 0 0 0-.1-2.2s-.8-.2-2.4.9a8 8 0 0 0-3.7 0C4.5 2.2 3.7 2.4 3.7 2.4a2.9 2.9 0 0 0-.1 2.2 3.1 3.1 0 0 0-.9 2.2c0 3.1 1.8 3.8 3.7 4-.3.3-.4.7-.4 1.2",
  linkedin: "M3.5 6.5v7M3.5 3v.2M7 13.5v-7M7 9.5a2.9 2.9 0 0 1 5.8 0v4",
  instagram: "M5 2h6a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3ZM8 10.7a2.7 2.7 0 1 0 0-5.4 2.7 2.7 0 0 0 0 5.4ZM11.5 4.5v.1",
};

export type IconName = keyof typeof paths;

export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d={paths[name]} />
    </svg>
  );
}
