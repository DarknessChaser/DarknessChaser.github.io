<script lang="ts">
import I18nKey from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import type { PostForList } from "@utils/content-utils";
import { getPostUrlBySlug } from "@utils/url-utils";
import { onMount } from "svelte";

export let sortedPosts: PostForList[] = [];

interface Group {
	year: number;
	posts: PostForList[];
}

interface Filters {
	tags: string[];
	categories: string[];
	uncategorized: boolean;
}

function readFilters(): Filters {
	const params = new URLSearchParams(window.location.search);
	return {
		tags: params.getAll("tag"),
		categories: params.getAll("category"),
		uncategorized: params.get("uncategorized") !== null,
	};
}

function applyFilters(posts: PostForList[], filters: Filters): PostForList[] {
	let filtered = posts;

	if (filters.tags.length > 0) {
		filtered = filtered.filter(
			(post) =>
				Array.isArray(post.data.tags) &&
				post.data.tags.some((tag) => filters.tags.includes(tag)),
		);
	}

	if (filters.categories.length > 0) {
		filtered = filtered.filter(
			(post) =>
				post.data.category && filters.categories.includes(post.data.category),
		);
	}

	if (filters.uncategorized) {
		filtered = filtered.filter((post) => !post.data.category);
	}

	return filtered;
}

// Front matter 中的日期是 UTC 零点，因此这里也按 UTC 读取；否则构建机器与访客
// 的时区可能会算出不同的文章年份，导致 SSR 标记与水合后的标记不一致。
function groupByYear(posts: PostForList[]): Group[] {
	const grouped = new Map<number, PostForList[]>();

	for (const post of posts) {
		const year = post.data.published.getUTCFullYear();
		const bucket = grouped.get(year);
		if (bucket) {
			bucket.push(post);
		} else {
			grouped.set(year, [post]);
		}
	}

	return Array.from(grouped, ([year, list]) => ({ year, posts: list })).sort(
		(a, b) => b.year - a.year,
	);
}

// 在构建时渲染完整归档，让页面在没有 JS 时也能正常使用，并让爬虫看到所有文章；
// 只有在 island 水合后，才会根据查询字符串筛选内容。
let groups = groupByYear(sortedPosts);

onMount(() => {
	const filters = readFilters();
	if (
		filters.tags.length === 0 &&
		filters.categories.length === 0 &&
		!filters.uncategorized
	) {
		return;
	}
	groups = groupByYear(applyFilters(sortedPosts, filters));
});

function formatDate(date: Date) {
	const month = (date.getUTCMonth() + 1).toString().padStart(2, "0");
	const day = date.getUTCDate().toString().padStart(2, "0");
	return `${month}-${day}`;
}

function formatTag(tagList: string[]) {
	return tagList.map((t) => `#${t}`).join(" ");
}
</script>

<div class="card-base px-8 py-6">
    {#each groups as group}
        <div>
            <div class="flex flex-row w-full items-center h-[3.75rem]">
                <div class="w-[15%] md:w-[10%] transition text-2xl font-bold text-right text-75 tabular-nums">
                    {group.year}
                </div>
                <div class="w-[15%] md:w-[10%]">
                    <div
                            class="h-3 w-3 bg-none rounded-full outline outline-[var(--primary)] mx-auto
                  -outline-offset-[2px] z-50 outline-3"
                    ></div>
                </div>
                <div class="w-[70%] md:w-[80%] transition text-left text-50 tabular-nums">
                    {group.posts.length} {i18n(group.posts.length === 1 ? I18nKey.postCount : I18nKey.postsCount)}
                </div>
            </div>

            {#each group.posts as post}
                <a
                        href={getPostUrlBySlug(post.slug)}
                        aria-label={post.data.title}
                        class="group btn-plain !block h-10 w-full rounded-lg hover:text-[initial]"
                >
                    <div class="flex flex-row justify-start items-center h-full">
                        <!-- 日期 -->
                        <div class="w-[15%] md:w-[10%] transition text-sm text-right text-50 tabular-nums">
                            {formatDate(post.data.published)}
                        </div>

                        <!-- 圆点和连线 -->
                        <div class="w-[15%] md:w-[10%] relative dash-line h-full flex items-center">
                            <div
                                    class="transition-all mx-auto w-1 h-1 rounded group-hover:h-5
                       bg-[oklch(0.5_0.05_var(--hue))] group-hover:bg-[var(--primary)]
                       outline outline-4 z-50
                       outline-[var(--card-bg)]
                       group-hover:outline-[var(--btn-plain-bg-hover)]
                       group-active:outline-[var(--btn-plain-bg-active)]"
                            ></div>
                        </div>

                        <!-- 文章标题 -->
                        <div
                                class="w-[70%] md:max-w-[65%] md:w-[65%] text-left font-bold
                     group-hover:translate-x-1 transition-all group-hover:text-[var(--primary)]
                     text-75 pr-8 whitespace-nowrap overflow-ellipsis overflow-hidden"
                        >
                            {post.data.title}
                        </div>

                        <!-- 标签列表 -->
                        <div
                                class="hidden md:block md:w-[15%] text-left text-sm transition
                     whitespace-nowrap overflow-ellipsis overflow-hidden text-30"
                        >
                            {formatTag(post.data.tags)}
                        </div>
                    </div>
                </a>
            {/each}
        </div>
    {/each}
</div>
