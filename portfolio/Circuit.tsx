import { useState } from "react";

// Ports run clockwise from north. Every layout has a path from tile 0 to tile 15.
const layouts = [
  [0, 1, 5, 6, 2, 3, 7, 11, 10, 9, 13, 14, 15],
  [0, 4, 8, 9, 5, 1, 2, 6, 10, 14, 15],
  [0, 1, 2, 6, 5, 4, 8, 12, 13, 9, 10, 11, 15],
];
const offsets = [-4, 1, 4, -1];
const directions = ["up", "right", "down", "left"];
function newBoard() {
  const path = layouts[Math.floor(Math.random() * layouts.length)];
  return Array.from({ length: 16 }, (_, index) => {
    const position = path.indexOf(index);
    const previous = path[position - 1] ?? -1;
    const next = path[position + 1] ?? 16;
    const straight =
      position < 0 ? Math.random() < 0.5 : previous + next === 2 * index;
    return {
      straight,
      rotation: index === 0 ? 0 : Math.floor(Math.random() * 4),
    };
  });
}

function ports(tile: ReturnType<typeof newBoard>[number]) {
  return [tile.rotation, (tile.rotation + (tile.straight ? 2 : 1)) % 4];
}

function trace(tiles: ReturnType<typeof newBoard>) {
  const powered = new Set<number>();
  let index = 0;
  let input = 3;
  while (tiles[index] && !powered.has(index)) {
    const exits = ports(tiles[index]);
    if (!exits.includes(input)) break;
    powered.add(index);
    const output = exits.find((port) => port !== input)!;
    if (output === 1 && index % 4 === 3) return { powered, won: index === 15 };
    if (output === 3 && index % 4 === 0) break;
    index += offsets[output];
    input = (output + 2) % 4;
  }
  return { powered, won: false };
}

export function Circuit() {
  const [tiles, setTiles] = useState(newBoard);
  const { powered, won } = trace(tiles);
  function rotate(index: number) {
    setTiles((current) =>
      current.map((tile, i) =>
        i === index ? { ...tile, rotation: (tile.rotation + 1) % 4 } : tile,
      ),
    );
  }
  return (
    <section className="wrap" id="play">
      <div>
        <i className="sprite chip" />
        <h2>Light it up.</h2>
        <p>
          Tap a tile to rotate the wire. Connect the battery at the top left to
          the LED at the bottom right.
        </p>
        <p className="status" role="status">
          {won ? "Circuit complete! The LED is on." : "LED off"}
        </p>
        <button className="button" onClick={() => setTiles(newBoard())}>
          New circuit
        </button>
      </div>
      <div
        id="board"
        role="group"
        aria-label="Circuit puzzle"
        className={won ? "won" : ""}
      >
        {tiles.map((tile, index) => (
          <button
            key={index}
            className={powered.has(index) ? "powered" : ""}
            aria-label={
              "Tile " +
              (index + 1) +
              ", " +
              ports(tile)
                .map((port) => directions[port])
                .join(" to ") +
              (powered.has(index) ? ", powered" : "")
            }
            onClick={() => rotate(index)}
          >
            {ports(tile).map((port) => (
              <i
                key={port}
                style={{ transform: "rotate(" + port * 90 + "deg)" }}
              />
            ))}
          </button>
        ))}
      </div>
    </section>
  );
}
