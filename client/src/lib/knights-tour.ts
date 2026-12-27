/** Squares are 0–63, row-major from the top-left (a8 = 0, h1 = 63). */
export const BOARD_SIZE = 8;
export const TOTAL_SQUARES = BOARD_SIZE * BOARD_SIZE;
/** g1, where White's king's knight begins every game. */
export const START_SQUARE = 62;

const JUMPS = [
  [1, 2], [2, 1], [2, -1], [1, -2],
  [-1, -2], [-2, -1], [-2, 1], [-1, 2],
] as const;

const NEIGHBOURS: number[][] = Array.from({ length: TOTAL_SQUARES }, (_, sq) => {
  const col = sq % BOARD_SIZE;
  const row = Math.floor(sq / BOARD_SIZE);
  return JUMPS.map(([dc, dr]) => [col + dc, row + dr])
    .filter(([c, r]) => c >= 0 && c < BOARD_SIZE && r >= 0 && r < BOARD_SIZE)
    .map(([c, r]) => r * BOARD_SIZE + c);
});

export function squareName(sq: number) {
  return `${"abcdefgh"[sq % BOARD_SIZE]}${BOARD_SIZE - Math.floor(sq / BOARD_SIZE)}`;
}

/** Unvisited squares the knight can reach from the end of `path`. */
export function legalMoves(path: number[]) {
  const visited = new Set(path);
  return NEIGHBOURS[path[path.length - 1]].filter((sq) => !visited.has(sq));
}

/**
 * Extends `path` to a full tour using Warnsdorff's rule (always jump to the
 * square with the fewest onward exits), backtracking within a fixed budget.
 * Returns null when no tour turns up in time.
 */
export function completeTour(path: number[], budget = 20000): number[] | null {
  const route = [...path];
  const visited = new Set(path);
  let steps = 0;

  const exits = (sq: number) => NEIGHBOURS[sq].filter((n) => !visited.has(n)).length;

  const search = (): boolean => {
    if (route.length === TOTAL_SQUARES) return true;
    if (++steps > budget) return false;
    const options = NEIGHBOURS[route[route.length - 1]]
      .filter((sq) => !visited.has(sq))
      .sort((a, b) => exits(a) - exits(b));
    for (const sq of options) {
      route.push(sq);
      visited.add(sq);
      if (search()) return true;
      route.pop();
      visited.delete(sq);
    }
    return false;
  };

  return search() ? route : null;
}
