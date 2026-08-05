import { announcementConfig } from "./announcement";
import { pioConfig, sakuraConfig } from "./effects";
import { musicPlayerConfig } from "./music";
import { profileConfig } from "./profile";
import { sidebarLayoutConfig } from "./sidebar";
import { fullscreenWallpaperConfig } from "./wallpaper";

export const widgetConfigs = {
	profile: profileConfig,
	announcement: announcementConfig,
	music: musicPlayerConfig,
	layout: sidebarLayoutConfig,
	sakura: sakuraConfig,
	fullscreenWallpaper: fullscreenWallpaperConfig,
	pio: pioConfig,
} as const;
