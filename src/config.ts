import type {
	ExpressiveCodeConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "漆黑菌的博客",
	shortTitle: "漆黑菌", // PWA 的短名称和主屏幕标签；未设置时回退为 title
	subtitle: "人生梦想之一是和叶绿体整合，这样就可以不吃饭了。",
	lang: "zh_CN", // 可选 'zh_CN' 或 'en'，详见 src/i18n/translation.ts
	themeColor: {
		hue: 250, // 主题颜色的默认色相，范围为 0 到 360，例如：红色 0、蓝绿色 200、青色 250、粉色 345
		fixed: false, // 是否向访客隐藏主题颜色选择器
	},
	banner: {
		enable: true,
		src: "assets/images/home-bg.jpg", // 相对于 /src 目录；若以 '/' 开头，则相对于 /public 目录
		position: "center", // 对应 object-position，仅支持 'top'、'center'、'bottom'，默认为 'center'
		credit: {
			enable: false, // 是否显示横幅图片的署名
			text: "", // 要显示的署名文本
			url: "", // （可选）原作品或作者主页的链接
		},
	},
	toc: {
		enable: true, // 是否在文章右侧显示目录
		depth: 2, // 目录中显示的最大标题层级，范围为 1 到 3
	},
	favicon: [
		// 使用“黑”字形作为网站图标：浅色模式为黑色，深色模式为白色。
		{ src: "/favicon/favicon-light-32.png", theme: "light", sizes: "32x32" },
		{ src: "/favicon/favicon-light-128.png", theme: "light", sizes: "128x128" },
		{ src: "/favicon/favicon-light-180.png", theme: "light", sizes: "180x180" },
		{ src: "/favicon/favicon-light-192.png", theme: "light", sizes: "192x192" },
		{ src: "/favicon/favicon-dark-32.png", theme: "dark", sizes: "32x32" },
		{ src: "/favicon/favicon-dark-128.png", theme: "dark", sizes: "128x128" },
		{ src: "/favicon/favicon-dark-180.png", theme: "dark", sizes: "180x180" },
		{ src: "/favicon/favicon-dark-192.png", theme: "dark", sizes: "192x192" },
	],
};

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		LinkPreset.AllPosts,
		LinkPreset.About,
		{
			name: "GitHub",
			url: "https://github.com/DarknessChaser", // 内部链接不应包含基础路径，因为系统会自动添加
			external: true, // 显示外部链接图标，并在新标签页中打开
		},
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "assets/images/about-my-gentle.jpg", // 相对于 /src 目录；若以 '/' 开头，则相对于 /public 目录
	name: "漆黑菌",
	bio: "人生梦想之一是和叶绿体整合，这样就可以不吃饭了。",
	links: [
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/DarknessChaser",
		},
		{
			name: "RSS",
			icon: "fa6-solid:rss",
			url: "/rss.xml",
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	// 注意：部分样式（例如背景色）会被覆盖，详见 astro.config.mjs。
	// 请选择深色主题，因为当前博客主题仅支持深色背景。
	theme: "github-dark",
};
