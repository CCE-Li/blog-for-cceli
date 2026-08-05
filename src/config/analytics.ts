export const umamiConfig = {
	enabled: false, // 鏄惁鏄剧ずUmami缁熻
	apiKey: import.meta.env.UMAMI_API_KEY || "api_xxxxxxxx", // API瀵嗛挜浼樺厛浠庣幆澧冨彉閲忚鍙栵紝鍚﹀垯浣跨敤閰嶇疆鏂囦欢涓殑鍊?
	baseUrl: "https://api.umami.is", // Umami Cloud API鍦板潃
	scripts: `
<script defer src="https://analytics.umami.is/script.js" data-website-id="your-website-id"></script>
  `.trim(), // 涓婇潰濉綘瑕佹彃鍏ョ殑Script,涓嶇敤鍐嶅幓Layout涓彃鍏?
} as const;
