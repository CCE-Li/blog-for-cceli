import type { SiteConfig } from "../types/config";

const SITE_LANG = "zh_CN";

export const siteConfig: SiteConfig = {
	title: "cce-li",
	subtitle: "Just a blog",

	lang: SITE_LANG,

	themeColor: {
		hue: 305, // 涓婚鑹茬殑榛樿鑹茬浉锛岃寖鍥翠粠 0 鍒?360銆備緥濡傦細绾㈣壊锛?锛岄潚鑹诧細200锛岃摑缁胯壊锛?50锛岀矇鑹诧細345
		fixed: false, // 瀵硅闂€呴殣钘忎富棰樿壊閫夋嫨鍣?
	},

	bangumi: {
		userId: "cceli", // 鍦ㄦ澶勮缃綘鐨凚angumi鐢ㄦ埛ID锛屽彲浠ヨ缃负 "sai" 娴嬭瘯
	},

	anime: {
		mode: "bangumi", // 鐣墽椤甸潰妯″紡锛?bangumi" 浣跨敤Bangumi API锛?bilibili" 浣跨敤B绔橝PI锛?local" 浣跨敤鏈湴閰嶇疆
		bilibili: {
			userId: "440430791", // B绔欑敤鎴稩D锛岄渶瑕佹浛鎹负瀹為檯鐨勭敤鎴稩D
			apiKey: "", // B绔橝PI瀵嗛挜锛堝鏋滈渶瑕侊級
			useUserFollow: true, // 鏄惁浣跨敤鐢ㄦ埛杩界暘鏁版嵁锛宖alse鍒欎娇鐢ㄧ儹闂ㄦ暟鎹?
		},
	},

	banner: {
		enable: true, // 鏄惁鍚姩Banner澹佺焊妯″紡

		// 鏀寔鍗曞紶鍥剧墖鎴栧浘鐗囨暟缁勶紝褰撴暟缁勯暱搴?> 1 鏃惰嚜鍔ㄥ惎鐢ㄨ疆鎾?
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

		position: "center", // 绛夊悓浜?object-position锛屼粎鏀寔 'top', 'center', 'bottom'銆傞粯璁や负 'center'

		carousel: {
			enable: true, // 涓?true 鏃讹細涓哄寮犲浘鐗囧惎鐢ㄨ疆鎾€備负 false 鏃讹細浠庢暟缁勪腑闅忔満鏄剧ず涓€寮犲浘鐗?

			interval: 5, // 杞挱闂撮殧鏃堕棿锛堢锛?
		},

		// PicFlow API鏀寔(鏅鸿兘鍥剧墖API)
		imageApi: {
			enable: false, // 鍚敤鍥剧墖API
			url: "http://domain.com/api_v2.php?format=text&count=4", // API鍦板潃锛岃繑鍥炴瘡琛屼竴涓浘鐗囬摼鎺ョ殑鏂囨湰
		},
		// 杩欓噷闇€瑕佷娇鐢≒icFlow API鐨凾ext杩斿洖绫诲瀷,鎵€浠ユ垜浠渶瑕乫ormat=text鍙傛暟
		// 椤圭洰鍦板潃:https://github.com/matsuzaka-yuki/PicFlow-API
		// 璇疯嚜琛屾惌寤篈PI

		homeText: {
			enable: true, // 鍦ㄤ富椤垫樉绀鸿嚜瀹氫箟鏂囨湰
			title: "K-ON!!!", // 涓婚〉妯箙涓绘爣棰?

			subtitle: [
				"A Showcase Demo Site",
				"Carousel Highlight: Innovation",
				"Carousel Focus: User Experience",
				"Carousel Spot: Core Advantages",
			],
			typewriter: {
				enable: true, // 鍚敤鍓爣棰樻墦瀛楁満鏁堟灉

				speed: 100, // 鎵撳瓧閫熷害锛堟绉掞級
				deleteSpeed: 50, // 鍒犻櫎閫熷害锛堟绉掞級
				pauseTime: 2000, // 瀹屽叏鏄剧ず鍚庣殑鏆傚仠鏃堕棿锛堟绉掞級
			},
		},

		credit: {
			enable: false, // 鏄剧ず妯箙鍥剧墖鏉ユ簮鏂囨湰

			text: "Describe", // 瑕佹樉绀虹殑鏉ユ簮鏂囨湰
			url: "", // 锛堝彲閫夛級鍘熷鑹烘湳鍝佹垨鑹烘湳瀹堕〉闈㈢殑 URL 閾炬帴
		},

		navbar: {
			transparentMode: "semifull", // 瀵艰埅鏍忛€忔槑妯″紡锛?semi" 鍗婇€忔槑鍔犲渾瑙掞紝"full" 瀹屽叏閫忔槑锛?semifull" 鍔ㄦ€侀€忔槑
		},
	},
	toc: {
		enable: true, // 鍚敤鐩綍鍔熻兘
		depth: 3, // 鐩綍娣卞害锛?-6锛? 琛ㄧず鍙樉绀?h1 鏍囬锛? 琛ㄧず鏄剧ず h1 鍜?h2 鏍囬锛屼緷姝ょ被鎺?
	},
	generateOgImages: false, // 鍚敤鐢熸垚OpenGraph鍥剧墖鍔熻兘,娉ㄦ剰寮€鍚悗瑕佹覆鏌撳緢闀挎椂闂达紝涓嶅缓璁湰鍦拌皟璇曠殑鏃跺€欏紑鍚?
	favicon: [
		// 鐣欑┖浠ヤ娇鐢ㄩ粯璁?favicon
		// {
		//   src: '/favicon/icon.png',    // 鍥炬爣鏂囦欢璺緞
		//   theme: 'light',              // 鍙€夛紝鎸囧畾涓婚 'light' | 'dark'
		//   sizes: '32x32',              // 鍙€夛紝鍥炬爣澶у皬
		// }
	],

	// 瀛椾綋閰嶇疆
	font: {
		zenMaruGothic: {
			enable: true, // 鍚敤鍏ㄥ眬鍦嗕綋閫傚悎鏃ヨ鍜岃嫳璇紝瀵逛腑鏂囬€傞厤涓€鑸?
		},
		hanalei: {
			enable: true, // 鍚敤 Hanalei 瀛椾綋浣滀负鍏ㄥ眬瀛椾綋锛岄€傚悎涓枃鍘讳娇鐢?
		},
	},
	showLastModified: true, // 鎺у埗鈥滀笂娆＄紪杈戔€濆崱鐗囨樉绀虹殑寮€鍏?
};
