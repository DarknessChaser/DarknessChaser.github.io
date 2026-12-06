import sitemap from "@astrojs/sitemap";
import svelte from "@astrojs/svelte";
import tailwind from "@astrojs/tailwind";
import { pluginCollapsibleSections } from "@expressive-code/plugin-collapsible-sections";
import { pluginLineNumbers } from "@expressive-code/plugin-line-numbers";
import swup from "@swup/astro";
import AstroPWA from "@vite-pwa/astro";
import expressiveCode from "astro-expressive-code";
import icon from "astro-icon";
import { defineConfig } from "astro/config";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeComponents from "rehype-components"; /* Render the custom directive content */
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import remarkDirective from "remark-directive"; /* Handle directives */
import remarkGithubAdmonitionsToDirectives from "remark-github-admonitions-to-directives";
import remarkMath from "remark-math";
import remarkSectionize from "remark-sectionize";
import { expressiveCodeConfig, siteConfig } from "./src/config.ts";
import { pluginLanguageBadge } from "./src/plugins/expressive-code/language-badge.ts";
import { AdmonitionComponent } from "./src/plugins/rehype-component-admonition.ts";
import { GithubCardComponent } from "./src/plugins/rehype-component-github-card.ts";
import { parseDirectiveNode } from "./src/plugins/remark-directive-rehype.ts";
import { remarkExcerpt } from "./src/plugins/remark-excerpt.ts";
import { remarkReadingTime } from "./src/plugins/remark-reading-time.ts";
import { pluginCustomCopyButton } from "./src/plugins/expressive-code/custom-copy-button.ts";
import { legacyPostRedirects } from "./src/utils/legacy-redirects.ts";
import { getPageBgHex } from "./src/utils/theme-color.ts";

const pwaThemeColor = getPageBgHex(false, siteConfig.themeColor.hue);

// https://astro.build/config
export default defineConfig({
	site: "https://darknesschaser.github.io/",
	base: "/",
	trailingSlash: "always",
	// Old Jekyll-era (and pre-rename) post URLs; see src/utils/legacy-redirects.ts.
	redirects: legacyPostRedirects("./src/content/posts"),
	integrations: [
		tailwind({
			nesting: true,
		}),
		swup({
			theme: false,
			animationClass: "transition-swup-", // see https://swup.js.org/options/#animationselector
			// the default value `transition-` cause transition delay
			// when the Tailwind class `transition-all` is used
			containers: ["main", "#toc"],
			smoothScrolling: true,
			cache: true,
			preload: true,
			accessibility: true,
			updateHead: true,
			updateBodyClass: false,
			globalInstance: true,
		}),
		icon({
			include: {
				"fa6-brands": ["*"],
				"fa6-regular": ["*"],
				"fa6-solid": ["*"],
			},
		}),
		expressiveCode({
			themes: [expressiveCodeConfig.theme],
			plugins: [
				pluginCollapsibleSections(),
				pluginLineNumbers(),
				pluginLanguageBadge(),
				pluginCustomCopyButton()
			],
			defaultProps: {
				wrap: true,
				overridesByLang: {
					'shellsession': {
						showLineNumbers: false,
					},
				},
			},
			styleOverrides: {
				codeBackground: "var(--codeblock-bg)",
				borderRadius: "0.75rem",
				borderColor: "none",
				codeFontSize: "0.875rem",
				codeFontFamily: "var(--font-mono)",
				codeLineHeight: "1.5rem",
				frames: {
					editorBackground: "var(--codeblock-bg)",
					terminalBackground: "var(--codeblock-bg)",
					terminalTitlebarBackground: "var(--codeblock-topbar-bg)",
					editorTabBarBackground: "var(--codeblock-topbar-bg)",
					editorActiveTabBackground: "none",
					editorActiveTabIndicatorBottomColor: "var(--primary)",
					editorActiveTabIndicatorTopColor: "none",
					editorTabBarBorderBottomColor: "var(--codeblock-topbar-bg)",
					terminalTitlebarBorderBottomColor: "none"
				},
				textMarkers: {
					delHue: 0,
					insHue: 180,
					markHue: 250
				}
			},
			frames: {
				showCopyToClipboardButton: false,
			}
		}),
        svelte(),
		sitemap(),
		AstroPWA({
			mode: "production",
			base: "/",
			scope: "/",
			registerType: "prompt",
			injectRegister: false,
			strategies: "injectManifest",
			srcDir: "src",
			filename: "sw.ts",
			includeAssets: ["favicon.ico", "apple-touch-icon.png"],
			manifest: {
				id: "/",
				name: siteConfig.title,
				short_name: siteConfig.shortTitle ?? siteConfig.title,
				description: siteConfig.subtitle,
				lang: siteConfig.lang.replace("_", "-"),
				start_url: "/",
				scope: "/",
				display: "standalone",
				// The manifest has no per-color-scheme colors, so the splash screen
				// always uses the light page background.
				background_color: pwaThemeColor,
				theme_color: pwaThemeColor,
				categories: ["blog"],
				icons: [
					{
						src: "/pwa/icon-192.png",
						sizes: "192x192",
						type: "image/png",
						purpose: "any",
					},
					{
						src: "/pwa/icon-512.png",
						sizes: "512x512",
						type: "image/png",
						purpose: "any",
					},
					{
						src: "/pwa/icon-maskable-192.png",
						sizes: "192x192",
						type: "image/png",
						purpose: "maskable",
					},
					{
						src: "/pwa/icon-maskable-512.png",
						sizes: "512x512",
						type: "image/png",
						purpose: "maskable",
					},
				],
				shortcuts: [
					{
						name: "全部文章",
						short_name: "文章",
						url: "/posts/",
						icons: [
							{
								src: "/pwa/icon-192.png",
								sizes: "192x192",
								type: "image/png",
							},
						],
					},
					{
						name: "关于",
						short_name: "关于",
						url: "/about/",
						icons: [
							{
								src: "/pwa/icon-192.png",
								sizes: "192x192",
								type: "image/png",
							},
						],
					},
				],
			},
			injectManifest: {
				globPatterns: [
					"offline/index.html",
					"_astro/*.{css,js}",
					"pwa/icon-192.png",
				],
				globIgnores: ["**/sw.js", "**/workbox-*.js"],
			},
			devOptions: {
				enabled: false,
			},
		}),
	],
	markdown: {
		remarkPlugins: [
			[remarkMath, { singleDollarTextMath: false }],
			remarkReadingTime,
			remarkExcerpt,
			remarkGithubAdmonitionsToDirectives,
			remarkDirective,
			remarkSectionize,
			parseDirectiveNode,
		],
		rehypePlugins: [
			rehypeKatex,
			rehypeSlug,
			[
				rehypeComponents,
				{
					components: {
						github: GithubCardComponent,
						note: (x, y) => AdmonitionComponent(x, y, "note"),
						tip: (x, y) => AdmonitionComponent(x, y, "tip"),
						important: (x, y) => AdmonitionComponent(x, y, "important"),
						caution: (x, y) => AdmonitionComponent(x, y, "caution"),
						warning: (x, y) => AdmonitionComponent(x, y, "warning"),
					},
				},
			],
			[
				rehypeAutolinkHeadings,
				{
					behavior: "append",
					properties: {
						className: ["anchor"],
					},
					content: {
						type: "element",
						tagName: "span",
						properties: {
							className: ["anchor-icon"],
							"data-pagefind-ignore": true,
						},
						children: [
							{
								type: "text",
								value: "#",
							},
						],
					},
				},
			],
		],
	},
	vite: {
		build: {
			rollupOptions: {
				onwarn(warning, warn) {
					// temporarily suppress this warning
					if (
						warning.message.includes("is dynamically imported by") &&
						warning.message.includes("but also statically imported by")
					) {
						return;
					}
					warn(warning);
				},
			},
		},
	},
});
