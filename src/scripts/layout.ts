import {
	BANNER_HEIGHT,
	BANNER_HEIGHT_EXTEND,
	BANNER_HEIGHT_HOME,
	MAIN_PANEL_OVERLAPS_BANNER_HEIGHT,
} from "@constants/constants";
import { clearSwupCache, initOfflinePage } from "@utils/offline-posts";
import { getHue, getStoredTheme, setHue, setTheme } from "@utils/setting-utils";
import { syncThemeColor } from "@utils/theme-color";
import { pathsEqual, url } from "@utils/url-utils";
import { siteConfig } from "@/config";
import { initCustomScrollbar } from "./scrollbars";

const NAVBAR_HEIGHT = 72;

const bannerEnabled = !!document.getElementById("banner-wrapper");

function setClickOutsideToClose(panel: string, ignores: string[]) {
	document.addEventListener("click", (event) => {
		const panelDom = document.getElementById(panel);
		const tDom = event.target;
		if (!(tDom instanceof Node)) return; // Ensure the event target is an HTML Node
		for (const ig of ignores) {
			const ie = document.getElementById(ig);
			if (ie === tDom || ie?.contains(tDom)) {
				return;
			}
		}
		panelDom?.classList.add("float-panel-closed");
	});
}
setClickOutsideToClose("display-setting", [
	"display-setting",
	"display-settings-switch",
]);
setClickOutsideToClose("nav-menu-panel", ["nav-menu-panel", "nav-menu-switch"]);
setClickOutsideToClose("search-panel", [
	"search-panel",
	"search-bar",
	"search-switch",
]);

function showBanner() {
	if (!siteConfig.banner.enable) return;

	const banner = document.getElementById("banner");
	if (!banner) {
		console.error("Banner element not found");
		return;
	}

	banner.classList.remove("opacity-0", "scale-105");
}

/* Load settings when entering the site */
setTheme(getStoredTheme());
setHue(getHue());
initCustomScrollbar();
showBanner();
initOfflinePage();

window.addEventListener("online", () => {
	clearSwupCache();
});

function setupSwupHooks() {
	window.swup.hooks.on("link:click", () => {
		// Remove the delay for the first time page load
		document.documentElement.style.setProperty("--content-delay", "0ms");

		// prevent elements from overlapping the navbar
		if (!bannerEnabled) {
			return;
		}
		const threshold = window.innerHeight * (BANNER_HEIGHT / 100) - 72 - 16;
		const navbar = document.getElementById("navbar-wrapper");
		if (!navbar || !document.body.classList.contains("lg:is-home")) {
			return;
		}
		if (
			document.body.scrollTop >= threshold ||
			document.documentElement.scrollTop >= threshold
		) {
			navbar.classList.add("navbar-hidden");
		}
	});
	window.swup.hooks.on("content:replace", initCustomScrollbar);
	window.swup.hooks.on("visit:start", (visit: { to: { url: string } }) => {
		// change banner height immediately when a link is clicked
		if (pathsEqual(visit.to.url, url("/"))) {
			document.body.classList.add("lg:is-home");
		} else {
			document.body.classList.remove("lg:is-home");
		}

		// increase the page height during page transition to prevent the scrolling animation from jumping
		document.getElementById("page-height-extend")?.classList.remove("hidden");

		// Hide the TOC while scrolling back to top
		document.getElementById("toc-wrapper")?.classList.add("toc-not-ready");
	});
	window.swup.hooks.on("page:view", () => {
		// hide the temp high element when the transition is done
		document.getElementById("page-height-extend")?.classList.remove("hidden");
		syncThemeColor(getHue());
		initOfflinePage();
	});
	window.swup.hooks.on("visit:end", () => {
		setTimeout(() => {
			document.getElementById("page-height-extend")?.classList.add("hidden");

			// Just make the transition looks better
			document.getElementById("toc-wrapper")?.classList.remove("toc-not-ready");
		}, 200);
	});
}
if (window?.swup?.hooks) {
	setupSwupHooks();
} else {
	document.addEventListener("swup:enable", setupSwupHooks);
}

const backToTopBtn = document.getElementById("back-to-top-btn");
const toc = document.getElementById("toc-wrapper");
const navbar = document.getElementById("navbar-wrapper");

function isScrolledPast(threshold: number) {
	return (
		document.body.scrollTop > threshold ||
		document.documentElement.scrollTop > threshold
	);
}

function scrollFunction() {
	const bannerHeight = window.innerHeight * (BANNER_HEIGHT / 100);

	if (backToTopBtn) {
		if (isScrolledPast(bannerHeight)) {
			backToTopBtn.classList.remove("hide");
		} else {
			backToTopBtn.classList.add("hide");
		}
	}

	if (bannerEnabled && toc) {
		if (isScrolledPast(bannerHeight)) {
			toc.classList.remove("toc-hide");
		} else {
			toc.classList.add("toc-hide");
		}
	}

	if (!bannerEnabled) return;
	if (navbar) {
		const MAIN_PANEL_EXCESS_HEIGHT = MAIN_PANEL_OVERLAPS_BANNER_HEIGHT * 16; // The height the main panel overlaps the banner

		let navbarBannerHeight = BANNER_HEIGHT;
		if (
			document.body.classList.contains("lg:is-home") &&
			window.innerWidth >= 1024
		) {
			navbarBannerHeight = BANNER_HEIGHT_HOME;
		}
		const threshold =
			window.innerHeight * (navbarBannerHeight / 100) -
			NAVBAR_HEIGHT -
			MAIN_PANEL_EXCESS_HEIGHT -
			16;
		if (
			document.body.scrollTop >= threshold ||
			document.documentElement.scrollTop >= threshold
		) {
			navbar.classList.add("navbar-hidden");
		} else {
			navbar.classList.remove("navbar-hidden");
		}
	}
}
window.onscroll = scrollFunction;

window.onresize = () => {
	// calculate the --banner-height-extend, which needs to be a multiple of 4 to avoid blurry text
	let offset = Math.floor(window.innerHeight * (BANNER_HEIGHT_EXTEND / 100));
	offset = offset - (offset % 4);
	document.documentElement.style.setProperty(
		"--banner-height-extend",
		`${offset}px`,
	);
};
