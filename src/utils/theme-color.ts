/**
 * OKLCH lightness/chroma constants matching --page-bg in src/styles/variables.styl.
 * Shared with Layout.astro's inline head script so <meta name="theme-color">
 * stays in sync with both dark mode and the user's custom hue slider.
 */
export const PAGE_BG_LIGHT_L = 0.95;
export const PAGE_BG_LIGHT_C = 0.01;
export const PAGE_BG_DARK_L = 0.16;
export const PAGE_BG_DARK_C = 0.014;

/**
 * Convert OKLCH (L in [0, 1], C >= 0, H in degrees) to sRGB #rrggbb.
 */
export function oklchToHex(l: number, c: number, h: number): string {
	const rad = (h * Math.PI) / 180;
	const a = c * Math.cos(rad);
	const b = c * Math.sin(rad);

	const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
	const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
	const s_ = l - 0.0894841775 * a - 1.291485548 * b;

	const l3 = l_ * l_ * l_;
	const m3 = m_ * m_ * m_;
	const s3 = s_ * s_ * s_;

	const toSrgb = (v: number): number => {
		const clamped = Math.max(0, Math.min(1, v));
		const gamma =
			clamped <= 0.0031308
				? 12.92 * clamped
				: 1.055 * clamped ** (1 / 2.4) - 0.055;
		return Math.round(Math.max(0, Math.min(1, gamma)) * 255);
	};

	const r = toSrgb(4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3);
	const g = toSrgb(-1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3);
	const bl = toSrgb(-0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3);

	return `#${[r, g, bl].map((n) => n.toString(16).padStart(2, "0")).join("")}`;
}

export function getPageBgHex(isDark: boolean, hue: number): string {
	return isDark
		? oklchToHex(PAGE_BG_DARK_L, PAGE_BG_DARK_C, hue)
		: oklchToHex(PAGE_BG_LIGHT_L, PAGE_BG_LIGHT_C, hue);
}

export function syncThemeColor(hue: number): void {
	if (typeof document === "undefined") return;
	const isDark = document.documentElement.classList.contains("dark");
	const color = getPageBgHex(isDark, hue);
	let meta = document.querySelector<HTMLMetaElement>(
		'meta[name="theme-color"]',
	);
	if (!meta) {
		meta = document.createElement("meta");
		meta.name = "theme-color";
		document.head.appendChild(meta);
	}
	meta.content = color;
}
