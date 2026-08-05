import type { PioConfig, SakuraConfig } from "../types/config";

export const sakuraConfig: SakuraConfig = {
	enable: true, // 榛樿鍏抽棴妯辫姳鐗规晥
	sakuraNum: 8, // 妯辫姳鏁伴噺
	limitTimes: -1, // 妯辫姳瓒婄晫闄愬埗娆℃暟锛?1涓烘棤闄愬惊鐜?
	size: {
		min: 0.5, // 妯辫姳鏈€灏忓昂瀵稿€嶆暟
		max: 1.1, // 妯辫姳鏈€澶у昂瀵稿€嶆暟
	},
	opacity: {
		min: 0.3, // 妯辫姳鏈€灏忎笉閫忔槑搴?
		max: 0.7, // 妯辫姳鏈€澶т笉閫忔槑搴?
	},
	speed: {
		horizontal: {
			min: -0.9, // 姘村钩绉诲姩閫熷害鏈€灏忓€?
			max: -1.3, // 姘村钩绉诲姩閫熷害鏈€澶у€?
		},
		vertical: {
			min: 0.7, // 鍨傜洿绉诲姩閫熷害鏈€灏忓€?
			max: 1.0, // 鍨傜洿绉诲姩閫熷害鏈€澶у€?
		},
		rotation: 0.004, // 鏃嬭浆閫熷害
		fadeSpeed: 0.03, // 娑堝け閫熷害锛屼笉搴斿ぇ浜庢渶灏忎笉閫忔槑搴?
	},
	zIndex: 100, // 灞傜骇锛岀‘淇濇ū鑺卞湪鍚堥€傜殑灞傜骇鏄剧ず
};

// TODO: 閰嶇疆骞虫辰鍞湅鏉垮
// Pio 鐪嬫澘濞橀厤缃?
export const pioConfig: PioConfig = {
	enable: true, // 鍚敤鐪嬫澘濞?
	models: ["/pio/models/pio/model.json"], // 榛樿妯″瀷璺緞
	position: "left", // 榛樿浣嶇疆鍦ㄥ彸渚?
	width: 280, // 榛樿瀹藉害
	height: 250, // 榛樿楂樺害
	mode: "draggable", // 榛樿涓哄彲鎷栨嫿妯″紡
	hiddenOnMobile: true, // 榛樿鍦ㄧЩ鍔ㄨ澶囦笂闅愯棌
	dialog: {
		welcome: "Welcome to cce-li's blog!", // 娆㈣繋璇?
		touch: [
			"What are you doing?",
			"Stop touching me!",
			"HENTAI!",
			"Don't bully me like that!",
		], // 瑙︽懜鎻愮ず
		home: "Click here to go back to homepage!", // 棣栭〉鎻愮ず
		skin: ["Want to see my new outfit?", "The new outfit looks great~"], // 鎹㈣鎻愮ず
		close: "QWQ See you next time~", // 鍏抽棴鎻愮ず
		link: "https://github.com/CCE-Li/blog-for-cceli", // 鍏充簬閾炬帴
	},
};
