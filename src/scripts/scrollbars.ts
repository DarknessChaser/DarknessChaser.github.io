import "overlayscrollbars/overlayscrollbars.css";
import { OverlayScrollbars } from "overlayscrollbars";

// Wrap a KaTeX block in its own horizontally scrollable container.
function processKatexElement(element: HTMLElement) {
	if (!element.parentNode) return;
	if (element.hasAttribute("data-scrollbar-initialized")) return;

	const container = document.createElement("div");
	container.className = "katex-display-container";
	container.setAttribute("aria-label", "scrollable container for formulas");

	element.parentNode.insertBefore(container, element);
	container.appendChild(element);

	OverlayScrollbars(container, {
		scrollbars: {
			theme: "scrollbar-base scrollbar-auto",
			autoHide: "leave",
			autoHideDelay: 500,
			autoHideSuspend: false,
		},
	});

	element.setAttribute("data-scrollbar-initialized", "true");
}

export function initCustomScrollbar() {
	const bodyElement = document.querySelector("body");
	if (!bodyElement) return;
	OverlayScrollbars(
		// docs say that a initialization to the body element would affect native functionality like window.scrollTo
		// but just leave it here for now
		{
			target: bodyElement,
			cancel: {
				nativeScrollbarsOverlaid: true, // don't initialize the overlay scrollbar if there is a native one
			},
		},
		{
			scrollbars: {
				theme: "scrollbar-base scrollbar-auto py-1",
				autoHide: "move",
				autoHideDelay: 500,
				autoHideSuspend: false,
			},
		},
	);

	// KaTeX blocks are only wrapped once they come near the viewport.
	const katexObserver = new IntersectionObserver(
		(entries, observer) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					processKatexElement(entry.target as HTMLElement);
					observer.unobserve(entry.target);
				}
			}
		},
		{ root: null, rootMargin: "100px", threshold: 0.1 },
	);

	for (const element of document.querySelectorAll<HTMLElement>(
		".katex-display",
	)) {
		katexObserver.observe(element);
	}
}
