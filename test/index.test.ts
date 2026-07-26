import { describe, expect, expectTypeOf, it, vi } from "vitest";

import { indexBy } from "../src/index.js";

describe("indexBy", () => {
  it("maps each key to its value", () => {
    const values = [
      { id: "a", value: 1 },
      { id: "b", value: 2 },
    ];

    const result = indexBy(values, (value) => value.id);

    expect(result.get("a")).toBe(values[0]);
    expect(result.get("b")).toBe(values[1]);
    expectTypeOf(result).toEqualTypeOf<
      Map<string, { id: string; value: number }>
    >();
  });

  it("keeps the last value for duplicate keys without moving the key", () => {
    const result = indexBy(
      [
        { id: "a", value: 1 },
        { id: "b", value: 2 },
        { id: "a", value: 3 },
      ],
      (value) => value.id,
    );

    expect([...result]).toEqual([
      ["a", { id: "a", value: 3 }],
      ["b", { id: "b", value: 2 }],
    ]);
  });

  it("supports object keys and selector context", () => {
    const key = { id: 1 };
    const values = [10] as const;
    const selectKey = vi.fn<
      (value: 10, index: number, input: readonly 10[]) => typeof key
    >(() => key);

    const result = indexBy(values, selectKey);

    expect(result.get(key)).toBe(10);
    expect(selectKey).toHaveBeenCalledWith(10, 0, values);
    expect(values).toEqual([10]);
  });

  it("returns an empty Map for empty input", () => {
    expect(indexBy([], String)).toEqual(new Map());
  });
});
