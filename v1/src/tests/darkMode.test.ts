import { describe, expect, it } from "vitest"
import { readFileSync, readdirSync } from "fs"
import { join } from "path"

// PROD-3556: the app follows the Manager App's light and dark mode. App SDK 2.6 puts data-mode="dark" on <html>,
// and Plenum 2.8's stylesheet defines its colour classes as CSS variables that change with it. A colour it doesn't
// define (a hue outside Plenum's palette, a hex value) stays light in dark mode.

const root = join(__dirname, "..", "..")
const read = (path: string) => readFileSync(join(root, path), "utf8")
const sources = (dir: string): string[] =>
	readdirSync(join(root, dir), { withFileTypes: true }).flatMap((entry) => {
		const path = join(dir, entry.name)
		if (entry.isDirectory()) return entry.name === "tests" ? [] : sources(path)
		return /\.(tsx|jsx)$/.test(entry.name) ? [path] : []
	})
const files = () => ["src/app", "src/components"].flatMap(sources)

const PLENUM_HUES = ["gray", "primary", "blue", "red", "rose", "green", "yellow", "amber", "orange", "teal", "cyan", "pink"]

describe("dark mode", () => {
	it("uses only colour classes Plenum defines, so they follow the mode", () => {
		const offenders = files().flatMap((file) =>
			Array.from(read(file).matchAll(/\b(?:bg|text|border|border-b|border-r|ring|divide|outline)-([a-z]+)-(\d{2,3})(?:\/\d+)?\b/g))
				.filter(([, hue]) => !PLENUM_HUES.includes(hue))
				.map(([cls]) => `${file}: ${cls}`)
		)
		expect(offenders).toEqual([])
	})

	it("has no hex colours or fixed black text in the components", () => {
		const offenders = files().flatMap((file) =>
			Array.from(read(file).matchAll(/#[0-9a-fA-F]{3,6}\b|\btext-black\b/g)).map(([m]) => `${file}: ${m}`)
		)
		expect(offenders).toEqual([])
	})

	it("loads Plenum 2's stylesheet, which has the dark mode", () => {
		expect(read("src/app/layout.tsx")).toContain("@agility/plenum-ui/dist/tailwind.css")
	})

	it("doesn't follow the computer's dark mode (only the Manager App's)", () => {
		expect(read("src/app/globals.css")).not.toMatch(/prefers-color-scheme/)
		expect(read("tailwind.config.js")).toMatch(/darkMode:\s*\[\s*['"]class['"],\s*['"]\[data-mode="dark"\]['"]\s*\]/)
	})

	it("keeps Bynder's picker light, since Compact View has no dark look", () => {
		expect(read("src/components/AssetSelector.tsx")).toMatch(/useAgilityAppSDK\(\{\s*applyTheme:\s*false/)
	})

	it("uses no dropdown menus in the field, since a menu can't open outside the field's iframe", () => {
		for (const file of files()) expect(read(file), file).not.toMatch(/ButtonDropdown|ButtonDropDown/)
	})

	it("names Plenum icons by their Tabler names, since Plenum 2.8 draws no Heroicons", () => {
		for (const file of files()) expect(read(file), file).not.toMatch(/icon[=:]\s*\{?\s*["'][A-Z][A-Za-z]+Icon["']/)
	})

	it("is on the App SDK that applies the theme and the Plenum that has a dark mode", () => {
		const { dependencies } = JSON.parse(read("package.json"))
		expect(dependencies["@agility/app-sdk"]).toBe("2.6.0")
		const [major, minor, patch] = dependencies["@agility/plenum-ui"].split(".").map(Number)
		expect(major === 2 && (minor > 8 || (minor === 8 && patch >= 1))).toBe(true)
	})
})
