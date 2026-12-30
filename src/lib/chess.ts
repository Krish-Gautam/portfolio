/** Mate in one for White: Ra8#. */
export const fen = "6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1";

/** Square name to piece letter. Capitals are White. */
export function readBoard(position: string): Record<string, string> {
  const board: Record<string, string> = {};
  position
    .split(" ")[0]
    .split("/")
    .forEach((row, r) => {
      let file = 0;
      for (const c of row) {
        if (/\d/.test(c)) file += Number(c);
        else board["abcdefgh"[file++] + (8 - r)] = c;
      }
    });
  return board;
}

// shortcut: White's legal moves are listed by hand, replace with a move generator if more puzzles are added
export const moves: Record<string, string[]> = {
  a1: ["a2", "a3", "a4", "a5", "a6", "a7", "a8", "b1", "c1", "d1", "e1", "f1"],
  g1: ["f1", "h1"],
  f2: ["f3", "f4"],
  g2: ["g3", "g4"],
  h2: ["h3", "h4"],
};

export type Reply = { solved: boolean; text: string };

export function judge(from: string, to: string): Reply {
  if (from === "a1" && to === "a8")
    return { solved: true, text: "Rook to a8, checkmate. The black king is trapped behind its own pawns." };
  if (from === "a1" && to[0] === "a")
    return { solved: false, text: "Right piece, right direction. That move doesn’t give check yet, so go further." };
  if (from === "a1")
    return { solved: false, text: "The rook is the right piece. Try sending it up the board instead of along the row." };
  return { solved: false, text: "A safe move, but it isn’t check. Which piece can reach the black king’s row?" };
}
