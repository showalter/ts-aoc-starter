export function to2DNumberArray(input: string) {
    return input
        .split("\n")
        .map((line) => line.trim().split(/\s+/).map(Number));
}
