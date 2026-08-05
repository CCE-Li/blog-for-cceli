import type { ProfileConfig } from "../types/config";

export const profileConfig: ProfileConfig = {
	avatar: "assets/images/hand.png", // 相对于 /src 目录。如果以 '/' 开头，则相对于 /public 目录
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
