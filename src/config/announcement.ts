import type { AnnouncementConfig } from "../types/config";

export const announcementConfig: AnnouncementConfig = {
	title: "Announcement", // 鍏憡鏍囬
	content: "Welcome to my blog! This is a sample announcement.", // 鍏憡鍐呭
	closable: true, // 鍏佽鐢ㄦ埛鍏抽棴鍏憡
	link: {
		enable: true, // 鍚敤閾炬帴
		text: "Learn More", // 閾炬帴鏂囨湰
		url: "/about/", // 閾炬帴 URL
		external: false, // 鍐呴儴閾炬帴
	},
};
