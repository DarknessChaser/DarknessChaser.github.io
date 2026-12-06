import "overlayscrollbars/overlayscrollbars.css";
import { OverlayScrollbars } from "overlayscrollbars";

// 将 KaTeX 公式块放入独立的水平滚动容器。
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
		// 文档指出，在 body 元素上初始化可能会影响 window.scrollTo 等原生功能。
		// 暂时仍在此处初始化。
		{
			target: bodyElement,
			cancel: {
				nativeScrollbarsOverlaid: true, // 存在原生滚动条时不初始化覆盖式滚动条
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

	// 只有 KaTeX 公式块接近视口时，才为其创建滚动容器。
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
