import Key from "../i18nKey";
import type { Translation } from "../translation";

export const ko: Translation = {
	[Key.home]: "홈",
	[Key.about]: "소개",
	[Key.allPosts]: "전체 글",
	[Key.search]: "검색",

	[Key.notFound]: "페이지를 찾을 수 없습니다",
	[Key.notFoundDescription]:
		"이 주소에는 아무 내용도 없습니다. 링크가 잘못되었거나 페이지가 이동했을 수 있습니다.",

	[Key.offline]: "오프라인 상태입니다",
	[Key.offlineDescription]:
		"네트워크를 사용할 수 없으며 이 페이지는 아직 캐시되지 않았습니다. 연결 후 다시 시도하거나 아래의 캐시된 글을 읽어보세요.",
	[Key.offlineRetry]: "다시 시도",
	[Key.offlineCachedPosts]: "오프라인으로 읽을 수 있는 글",
	[Key.offlineCachedEmpty]:
		"캐시된 글이 아직 없습니다. 온라인에서 읽은 글은 자동으로 오프라인 저장됩니다.",
	[Key.offlineCommentsUnavailable]:
		"오프라인에서는 댓글을 불러올 수 없습니다. 연결 후 새로고침하세요.",

	[Key.pwaUpdateTitle]: "새 버전이 있습니다",
	[Key.pwaUpdateDescription]:
		"사이트가 업데이트되었습니다. 새로고침하여 최신 버전을 불러오세요.",
	[Key.pwaUpdateRefresh]: "새로고침",
	[Key.pwaUpdateDismiss]: "나중에",

	[Key.tags]: "태그",
	[Key.categories]: "카테고리",
	[Key.recentPosts]: "최근 게시물",

	[Key.comments]: "댓글",

	[Key.untitled]: "제목 없음",
	[Key.uncategorized]: "분류되지 않음",
	[Key.noTags]: "태그 없음",

	[Key.wordCount]: "단어",
	[Key.wordsCount]: "단어",
	[Key.minuteCount]: "분",
	[Key.minutesCount]: "분",
	[Key.postCount]: "게시물",
	[Key.postsCount]: "게시물",

	[Key.themeColor]: "테마 색상",

	[Key.lightMode]: "밝은 모드",
	[Key.darkMode]: "어두운 모드",
	[Key.systemMode]: "시스템 모드",

	[Key.more]: "더 보기",

	[Key.author]: "저자",
	[Key.publishedAt]: "게시일",
	[Key.license]: "라이선스",
};
