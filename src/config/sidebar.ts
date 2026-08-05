import type { SidebarLayoutConfig } from "../types/config";

export const sidebarLayoutConfig: SidebarLayoutConfig = {
	// 鏄惁鍚敤渚ц竟鏍忓姛鑳?
	enable: true,

	// 渚ц竟鏍忎綅缃細宸︿晶鎴栧彸渚?
	position: "left",

	// 渚ц竟鏍忕粍浠堕厤缃垪琛?
	components: [
		{
			// 缁勪欢绫诲瀷锛氱敤鎴疯祫鏂欑粍浠?
			type: "profile",
			// 鏄惁鍚敤璇ョ粍浠?
			enable: true,
			// 缁勪欢鏄剧ず椤哄簭锛堟暟瀛楄秺灏忚秺闈犲墠锛?
			order: 1,
			// 缁勪欢浣嶇疆锛?top" 琛ㄧず鍥哄畾鍦ㄩ《閮?
			position: "top",
			// CSS 绫诲悕锛岀敤浜庡簲鐢ㄦ牱寮忓拰鍔ㄧ敾
			class: "onload-animation",
			// 鍔ㄧ敾寤惰繜鏃堕棿锛堟绉掞級锛岀敤浜庨敊寮€鍔ㄧ敾鏁堟灉
			animationDelay: 0,
		},
		{
			// 缁勪欢绫诲瀷锛氬叕鍛婄粍浠?
			type: "announcement",
			// 鏄惁鍚敤璇ョ粍浠讹紙鐜板湪閫氳繃缁熶竴閰嶇疆鎺у埗锛?
			enable: true,
			// 缁勪欢鏄剧ず椤哄簭
			order: 2,
			// 缁勪欢浣嶇疆锛?top" 琛ㄧず鍥哄畾鍦ㄩ《閮?
			position: "top",
			// CSS 绫诲悕
			class: "onload-animation",
			// 鍔ㄧ敾寤惰繜鏃堕棿
			animationDelay: 50,
		},
		{
			// 缁勪欢绫诲瀷锛氬垎绫荤粍浠?
			type: "categories",
			// 鏄惁鍚敤璇ョ粍浠?
			enable: true,
			// 缁勪欢鏄剧ず椤哄簭
			order: 3,
			// 缁勪欢浣嶇疆锛?sticky" 琛ㄧず绮樻€у畾浣嶏紝鍙粴鍔?
			position: "sticky",
			// CSS 绫诲悕
			class: "onload-animation",
			// 鍔ㄧ敾寤惰繜鏃堕棿
			animationDelay: 150,
			// 鍝嶅簲寮忛厤缃?
			responsive: {
				// 鎶樺彔闃堝€硷細褰撳垎绫绘暟閲忚秴杩?涓椂鑷姩鎶樺彔
				collapseThreshold: 5,
			},
		},
		{
			// 缁勪欢绫诲瀷锛氭爣绛剧粍浠?
			type: "tags",
			// 鏄惁鍚敤璇ョ粍浠?
			enable: true,
			// 缁勪欢鏄剧ず椤哄簭
			order: 5,
			// 缁勪欢浣嶇疆锛?sticky" 琛ㄧず绮樻€у畾浣?
			position: "sticky",
			// CSS 绫诲悕
			class: "onload-animation",
			// 鍔ㄧ敾寤惰繜鏃堕棿
			animationDelay: 250,
			// 鍝嶅簲寮忛厤缃?
			responsive: {
				// 鎶樺彔闃堝€硷細褰撴爣绛炬暟閲忚秴杩?0涓椂鑷姩鎶樺彔
				collapseThreshold: 20,
			},
		},
	],

	// 榛樿鍔ㄧ敾閰嶇疆
	defaultAnimation: {
		// 鏄惁鍚敤榛樿鍔ㄧ敾
		enable: true,
		// 鍩虹寤惰繜鏃堕棿锛堟绉掞級
		baseDelay: 0,
		// 閫掑寤惰繜鏃堕棿锛堟绉掞級锛屾瘡涓粍浠朵緷娆″鍔犵殑寤惰繜
		increment: 50,
	},

	// 鍝嶅簲寮忓竷灞€閰嶇疆
	responsive: {
		// 鏂偣閰嶇疆锛堝儚绱犲€硷級
		breakpoints: {
			// 绉诲姩绔柇鐐癸細灞忓箷瀹藉害灏忎簬768px
			mobile: 768,
			// 骞虫澘绔柇鐐癸細灞忓箷瀹藉害灏忎簬1024px
			tablet: 1024,
			// 妗岄潰绔柇鐐癸細灞忓箷瀹藉害灏忎簬1280px
			desktop: 1280,
		},
		// 涓嶅悓璁惧鐨勫竷灞€妯″紡
		//hidden:涓嶆樉绀轰晶杈规爮(妗岄潰绔?   drawer:鎶藉眽妯″紡(绉诲姩绔笉鏄剧ず)   sidebar:鏄剧ず渚ц竟鏍?
		layout: {
			// 绉诲姩绔細鎶藉眽妯″紡
			mobile: "sidebar",
			// 骞虫澘绔細鏄剧ず渚ц竟鏍?
			tablet: "sidebar",
			// 妗岄潰绔細鏄剧ず渚ц竟鏍?
			desktop: "sidebar",
		},
	},
};
