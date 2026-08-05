import type { FullscreenWallpaperConfig } from "../types/config";

export const fullscreenWallpaperConfig: FullscreenWallpaperConfig = {
	enable: true, // 鍚敤鍏ㄥ睆澹佺焊鍔熻兘,闈濨anner妯″紡涓嬬敓鏁?
	src: {
		desktop: [
			"/assets/desktop-banner/d1.webp",
			"/assets/desktop-banner/d2.webp",
			"/assets/desktop-banner/d3.webp",
			"/assets/desktop-banner/d4.webp",
			"/assets/desktop-banner/d5.webp",
			"/assets/desktop-banner/d6.webp",
			"/assets/desktop-banner/d7.webp",
			"/assets/desktop-banner/d8.webp",
		], // 妗岄潰妯箙鍥剧墖
		mobile: [
			"/assets/mobile-banner/m1.webp",
			"/assets/mobile-banner/m2.webp",
			"/assets/mobile-banner/m3.webp",
			"/assets/mobile-banner/m4.webp",
			"/assets/mobile-banner/m5.webp",
			"/assets/mobile-banner/m6.webp",
			"/assets/mobile-banner/m7.webp",
			"/assets/mobile-banner/m8.webp",
		], // 绉诲姩妯箙鍥剧墖
	}, // 浣跨敤鏈湴妯箙鍥剧墖
	position: "center", // 澹佺焊浣嶇疆锛岀瓑鍚屼簬 object-position
	carousel: {
		enable: true, // 鍚敤杞挱
		interval: 1, // 杞挱闂撮殧鏃堕棿锛堢锛?
	},
	zIndex: -1, // 灞傜骇锛岀‘淇濆绾稿湪鑳屾櫙灞?
	opacity: 0.8, // 澹佺焊閫忔槑搴?
	blur: 1, // 鑳屾櫙妯＄硦绋嬪害
};
