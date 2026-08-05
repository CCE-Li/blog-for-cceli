import type { ProfileConfig } from "../types/config";

export const profileConfig: ProfileConfig = {
	avatar: "assets/images/hand.png", // 鐩稿浜?/src 鐩綍銆傚鏋滀互 '/' 寮€澶达紝鍒欑浉瀵逛簬 /public 鐩綍
	name: "Matsuzaka Yuki",
	bio: "The world is big, you have to go and see",
	links: [
		{
			name: "Bilibli",
			icon: "fa6-brands:bilibili",
			url: "https://space.bilibili.com/440430791",
		},
		{
			name: "Gitee",
			icon: "mdi:git",
			url: "https://gitee.com/liyixin23",
		},
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/CCE-Li",
		},
		{
			name: "Discord",
			icon: "fa6-brands:discord",
			url: "https://discord.gg/KehuCbQVr",
		},
	],
};
