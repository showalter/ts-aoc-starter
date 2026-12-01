import { to2DNumberArray } from "../utils/input.js";

export function part1(input: string) {
    const numbers = to2DNumberArray(input);
    return numbers.flat().reduce((total, num) => total + num, 0);
}

export function part2(input: string) {
    const numbers = to2DNumberArray(input);
    return numbers.flat().reduce((total, num) => total * num, 1);
}
