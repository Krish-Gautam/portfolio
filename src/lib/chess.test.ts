import assert from "node:assert/strict";
import { test } from "node:test";
import { fen, judge, moves, readBoard } from "./chess.ts";

test("reads the puzzle position", () => {
  const board = readBoard(fen);
  assert.deepEqual(board, {
    g8: "k", f7: "p", g7: "p", h7: "p", f2: "P", g2: "P", h2: "P", a1: "R", g1: "K",
  });
});

test("every listed move starts on a white piece and ends on an empty square", () => {
  const board = readBoard(fen);
  const white = Object.keys(board).filter((s) => board[s] === board[s].toUpperCase());
  assert.deepEqual(Object.keys(moves).sort(), white.sort());
  for (const to of Object.values(moves).flat()) assert.equal(board[to], undefined);
});

test("only Ra8 solves it", () => {
  const solved = Object.entries(moves).flatMap(([from, tos]) =>
    tos.filter((to) => judge(from, to).solved).map((to) => from + to),
  );
  assert.deepEqual(solved, ["a1a8"]);
});
