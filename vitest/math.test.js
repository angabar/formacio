import { expect, test } from "vitest";

test("Math.sqrt works for perfect squares", () => {
    expect(Math.sqrt(4)).toBe(2);
    expect(Math.sqrt(144)).toBe(12);
    expect(Math.sqrt(0)).toBe(0);
});

test.for([
    [1, 1, 2],
    [3, 3, 6],
])("add(%s, %s) -> %s", ([a, b, expected]) => {
    expect(a + b).toBe(expected);
});
