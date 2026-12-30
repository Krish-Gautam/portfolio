"use client";

import { motion } from "motion/react";
import { useRef, useState } from "react";
import { fen, judge, moves, readBoard, type Reply } from "@/lib/chess";

const start = readBoard(fen);
const squares = [8, 7, 6, 5, 4, 3, 2, 1].flatMap((rank) => [..."abcdefgh"].map((file) => file + rank));
const names: Record<string, string> = { r: "rook", k: "king", p: "pawn" };
const shapes: Record<string, string> = {
  p: "M20 8a5 5 0 0 1 3.2 8.8C25.5 18 26 20 24.5 21.5c.5 4 2 6.5 4.5 8.5v3H11v-3c2.5-2 4-4.5 4.5-8.5C14 20 14.5 18 16.8 16.8A5 5 0 0 1 20 8Z",
  r: "M11 7h4v3h3V7h4v3h3V7h4v7l-3 3v9l3 3v4H11v-4l3-3v-9l-3-3Z",
  k: "M18.5 4h3v3h3v3h-3v3c5-2.5 11-.5 11 5 0 4-3 6-5 9v6h-15v-6c-2-3-5-5-5-9 0-5.5 6-7.5 11-5v-3h-3V7h3Z",
};

export function ChessPuzzle() {
  const [board, setBoard] = useState(start);
  const [from, setFrom] = useState<string>();
  const [focused, setFocused] = useState("a1");
  const [reply, setReply] = useState<Reply>();
  const grid = useRef<HTMLDivElement>(null);
  const targets = from ? moves[from] : [];

  const press = (square: string) => {
    setFocused(square);
    if (reply?.solved) return;
    if (from && targets.includes(square)) {
      const result = judge(from, square);
      setReply(result);
      setFrom(undefined);
      // A wrong move is answered but not played, so the puzzle stays as it was.
      if (result.solved) {
        const { [from]: piece, ...rest } = board;
        setBoard({ ...rest, [square]: piece });
      }
    } else if (moves[square]) {
      setFrom(from === square ? undefined : square);
      setReply(undefined);
    } else if (from) {
      setReply({ solved: false, text: `The ${names[board[from].toLowerCase()]} can’t move there. The dots show where it can go.` });
    } else {
      setReply({ solved: false, text: "You play White, the light pieces. Pick one to see its moves." });
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -8, ArrowDown: 8 }[e.key];
    if (!step) return;
    e.preventDefault();
    const now = squares.indexOf(focused);
    const next = now + step;
    if (next < 0 || next > 63 || (Math.abs(step) === 1 && next >> 3 !== now >> 3)) return;
    setFocused(squares[next]);
    grid.current!.querySelector<HTMLElement>(`[data-square=${squares[next]}]`)!.focus();
  };

  return (
    <div className="flex flex-1 flex-col gap-6 sm:flex-row sm:items-end lg:gap-8">
      <div
        ref={grid}
        role="group"
        aria-label="Chess board. Use the arrow keys to move between squares."
        onKeyDown={onKeyDown}
        className="grid w-full max-w-[400px] shrink-0 grid-cols-8 overflow-hidden rounded-sm border border-line-strong sm:w-[58%]"
      >
        {squares.map((square, i) => {
          const piece = board[square];
          const white = piece && piece === piece.toUpperCase();
          const target = targets.includes(square);
          return (
            <button
              key={square}
              type="button"
              data-square={square}
              tabIndex={square === focused ? 0 : -1}
              onClick={() => press(square)}
              aria-pressed={square === from}
              aria-label={`${square}${piece ? `, ${white ? "white" : "black"} ${names[piece.toLowerCase()]}` : ""}${target ? ", possible move" : ""}`}
              className={`relative grid aspect-square place-items-center -outline-offset-3 transition-colors hover:brightness-125 focus-visible:z-1 active:brightness-90 ${
                square === from ? "bg-[#6a7180]" : ((i >> 3) + i) % 2 ? "bg-[#2b303a]" : "bg-[#4a505c]"
              }`}
            >
              {piece && (
                <motion.svg
                  layoutId={`piece-${Object.keys(start).find((s) => s === square) ?? "a1"}`}
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  viewBox="0 0 40 40"
                  className="z-1 w-[88%]"
                  aria-hidden="true"
                >
                  <path d={shapes[piece.toLowerCase()]} fill={white ? "#f4f5f7" : "#0c0d10"} stroke={white ? "#0c0d10" : "#a3a9b5"} strokeWidth="1.2" strokeLinejoin="round" />
                </motion.svg>
              )}
              {target && <span className="absolute size-[26%] rounded-full bg-text/70" />}
            </button>
          );
        })}
      </div>
      <div className="flex flex-1 flex-col items-start gap-4">
        <p role="status" className={`min-h-[4.7em] ${reply ? "" : "text-muted"}`}>
          {reply?.text ?? "White to move. Find checkmate in one."}
        </p>
        <button
          type="button"
          onClick={() => {
            setBoard(start);
            setFrom(undefined);
            setReply(undefined);
          }}
          className="small-button"
        >
          Reset board
        </button>
      </div>
    </div>
  );
}
