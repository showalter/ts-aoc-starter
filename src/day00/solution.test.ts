import { describe, expect, it } from "vitest";
import { part1, part2 } from "./solution.js";

const SAMPLE_INPUT = `
1 2
3 4
`.trim();

describe("Day 0 (Example)", () => {
    it("solves part 1 sample", () => {
        expect(part1(SAMPLE_INPUT)).toBe(10);
    });

    it("solves part 2 sample", () => {
        expect(part2(SAMPLE_INPUT)).toBe(24);
    });
});
