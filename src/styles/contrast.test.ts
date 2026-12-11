import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const theme = readFileSync(new URL("./global.css", import.meta.url), "utf8");

function colorToken(name: string): number[] {
	const match = theme.match(new RegExp(`--color-${name}:\\s*(#[\\da-fA-F]{6})`));
	if (!match) throw new Error(`Missing color token: ${name}`);

	const hex = match[1].slice(1);
	return [0, 2, 4].map((index) => Number.parseInt(hex.slice(index, index + 2), 16));
}

function luminance(color: number[]): number {
	const [red, green, blue] = color.map((channel) => {
		const value = channel / 255;
		return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
	});

	return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrastRatio(foreground: number[], background: number[]): number {
	const [lighter, darker] = [luminance(foreground), luminance(background)].sort((a, b) => b - a);

	return (lighter + 0.05) / (darker + 0.05);
}

function blend(foreground: number[], background: number[], opacity: number): number[] {
	return foreground.map((channel, index) =>
		Math.round(channel * opacity + background[index] * (1 - opacity)),
	);
}

describe("design token contrast", () => {
	it("keeps body text and accent links at WCAG AA on paper surfaces", () => {
		const paper = colorToken("paper");
		const paper2 = colorToken("paper-2");

		expect(contrastRatio(colorToken("ink"), paper)).toBeGreaterThanOrEqual(4.5);
		expect(contrastRatio(colorToken("ink-2"), paper2)).toBeGreaterThanOrEqual(4.5);
		expect(contrastRatio(colorToken("ink-3"), paper)).toBeGreaterThanOrEqual(4.5);
		expect(contrastRatio(colorToken("cinnabar"), paper)).toBeGreaterThanOrEqual(4.5);
		expect(contrastRatio(colorToken("cinnabar-600"), paper)).toBeGreaterThanOrEqual(4.5);
		expect(contrastRatio(colorToken("cinnabar"), paper2)).toBeGreaterThanOrEqual(4.5);
	});

	it("keeps paper text readable on primary and dark surfaces", () => {
		const paper = colorToken("paper");
		const ink = colorToken("ink");

		expect(contrastRatio(paper, colorToken("cinnabar"))).toBeGreaterThanOrEqual(4.5);
		expect(contrastRatio(paper, colorToken("cinnabar-600"))).toBeGreaterThanOrEqual(4.5);
		expect(contrastRatio(blend(paper, ink, 0.6), ink)).toBeGreaterThanOrEqual(4.5);
	});
});
