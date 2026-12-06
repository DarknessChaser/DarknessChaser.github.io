// 旧版 Jekyll/Hux 网站在 /feed.xml 发布订阅源，因此仍有订阅者使用此地址。
// 这里重新导出规范实现，避免维护两份订阅源生成逻辑。
export { GET } from "./rss.xml";
