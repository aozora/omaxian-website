// Shared content for the Omaxian landing pages.
// Sourced from github.com/aozora/omaxian (README, install-scripts.md,
// community-plugins/README.md, community-apps/README.md, Omarchy v4.5.0 port).
// Last synced: 2026-12-20 — omaxian v1.3.8 (v1.3.6 to v1.3.8 release notes,
// community-apps/README.md, community-plugins/README.md). The repo’s main
// branch may move ahead of this tag.

export const REPO = 'https://github.com/aozora/omaxian';
export const LATEST_RELEASE = 'https://github.com/aozora/omaxian/releases/latest';
export const OMARCHY = 'https://omarchy.org';
export const QUICKSHELL = 'https://quickshell.org';
export const QUICKSHELL_INSTALL = 'https://quickshell.org/docs/guide/install/';
export const COMMUNITY_PLUGINS_DIR = `${REPO}/tree/main/community-plugins`;
export const COMMUNITY_APPS_DIR = `${REPO}/tree/main/community-apps`;

/** Published shell release. The OS ISO ships the same tag. */
export const SHELL_VERSION = '1.3.8';

/** Upstream Omarchy tag this shell tracks. */
export const OMARCHY_VERSION = '4.6.1';

// Site-wide (index page): the two ways to get Omaxian.
export const SITE_TAGLINE =
	'The Omarchy desktop on X11 — as a shell for your Debian, or as a whole OS';

export const SITE_PITCH =
	'Omaxian carries the Omarchy shell to X11 / XLibre and i3, without Wayland or systemd. Install it as a shell on the Debian-family system you already run, or boot Omaxian OS, a Devuan-based distribution that ships it as the default desktop.';

/** The line printed on the default wallpaper. */
export const EQUATION = ['omakase', 'x11', 'debian'];

export const SITE_LEDE =
	'The Omarchy desktop, carried over to X11 and i3 for Debian-family Linux. Add it to the system you already run, or boot the whole OS from a USB stick.';

export interface Pillar {
	id: string;
	name: string;
	title: string;
	text: string;
	/** Short mono notes under the card; `link` is rendered as a link before `text`. */
	facts: Array<string | { link: string; href: string; text: string }>;
}

/** The four things Omaxian is made of. Order matters: it is the order of the stars
    around the mark on the index page (top-left, top-right, bottom-left, bottom-right). */
export const PILLARS: Pillar[] = [
	{
		id: 'x11',
		name: 'X11 / XLibre',
		title: 'An X server, on purpose',
		text: 'Omarchy is built for Wayland and Hyprland. Omaxian carries the same desktop to X11 and runs on the X server you have, X.Org or XLibre.',
		facts: ['No Wayland, no Hyprland', 'XLibre is the X server on Omaxian OS']
	},
	{
		id: 'i3',
		name: 'i3wm',
		title: 'Tiling that stays out of the way',
		text: 'i3 manages the windows. The Omaxian shell draws the bar, dock, menu and panels around them with Quickshell.',
		facts: [
			'Super+K lists every key binding',
			{ link: 'bspwm', href: 'https://github.com/baskerville/bspwm', text: ' is planned' }
		]
	},
	{
		id: 'debian',
		name: 'Debian-based',
		title: 'apt underneath',
		text: 'The shell is tested on Debian 13, Devuan Excalibur and Xubuntu 26. Omaxian OS is built on Devuan 6, so it has no systemd.',
		facts: ['No dependency on any init system', 'FreeBSD support is planned']
	},
	{
		id: 'omarchy',
		name: 'Omarchy port',
		title: 'The Omarchy look and commands',
		text: 'Bar, dock, menu, themes and the omarchy-* commands come from Omarchy by DHH and 37signals. X11 is not Wayland, so compatibility is partial.',
		facts: [`Tracks Omarchy v${OMARCHY_VERSION}`, 'omarchy-plugin-check tests any Omarchy plugin']
	}
];

export const TAGLINE = 'A port of the Omarchy shell to debian-based distros on X11 / XLibre + i3';

export const PITCH =
	'Omaxian brings the Omarchy shell — its bar, dock, menu, themes and omarchy-* commands — to the Debian family on X11 / XLibre and i3, with no Wayland, no Hyprland and no dependency on systemd or other init systems.';

// The important caveat, kept to one line: this is the shell, not the OS.
export const SCOPE =
	'Not a distribution — it ports only the shell, and X11 differs from Wayland, so compatibility with Omarchy is partial.';

// Prominent credit to the upstream project.
export const ATTRIBUTION =
	'Omaxian is built on Omarchy by DHH and 37signals, and reuses its shell, themes and omarchy-* command set under the MIT licence. Omarchy is the original; Omaxian only carries it to X11.';

// Distributions Omaxian is regularly tested against.
export const TESTED_ON: string[] = ['Debian 13', 'Devuan Excalibur', 'Xubuntu 26'];

// Ubuntu 26.04 dropped X11 outright, so "Ubuntu" alone no longer works.
export const UBUNTU_NOTE =
	'Stock Ubuntu 26.04 ships without X11 — use Xubuntu, or `sudo apt install xubuntu-desktop`.';

export const REQUIREMENTS = 'An X11 session with i3. Log out and back in after installing.';

/** Full docs, install variants, community plugins, community apps and caveats live in the repo. */
export const DOCS = `${REPO}/tree/main/docs/omaxian`;

export interface Feature {
	title: string;
	blurb: string;
	key?: string;
}

export const FEATURES: Feature[] = [
	{
		title: 'Control Panel',
		key: 'Super+Ctrl+O',
		blurb: 'Audio, Bluetooth, wallpaper, theme and monitors in one popup.'
	},
	{
		title: 'Settings',
		key: 'Super+Ctrl+S',
		blurb: 'Bar, dock, fonts, keyboard layouts and startup apps in a real window — no config files.'
	},
	{
		title: 'App grid',
		blurb: 'Apps in the menu opens a searchable grid: type to filter, then press Enter or click.'
	},
	{
		title: 'Notification history',
		key: 'Super+Shift+Alt+,',
		blurb: 'Bring back what you missed. The last 50 notifications are kept.'
	},
	{
		title: 'Icon sets',
		blurb: 'Install or remove them from the menu, under Style > Install Icons and Remove Icons.'
	},
	{
		title: 'Dock modes',
		blurb:
			'Choose when the dock shows, under Settings > Dock. The bar is transparent by default; an existing setting is kept.'
	},
	{
		title: 'Dock',
		blurb: 'Pinned apps, running-app dots and hover magnification.'
	},
	{
		title: 'Display profiles',
		key: 'Super+Ctrl+D',
		blurb: 'Resolution, position and on/off per monitor, saved per layout.'
	},
	{
		title: 'Agents',
		key: 'Super+Shift+Ctrl+A',
		blurb:
			'Bar meter and panel for AI coding subscriptions — limits, balances and local stats across major providers.'
	},
	{
		title: 'Lock screen',
		key: 'Super+Ctrl+L',
		blurb:
			'i3lock-omaxian: a still image, or a rotating slideshow with video playback. Idle lock uses xss-lock.'
	},
	{
		title: 'Languages',
		blurb: 'Switch the shell UI among 50 languages; strings reload without restarting Quickshell.'
	},
	{
		title: 'Media widget',
		blurb: 'MPD and every MPRIS player behind one control.'
	},
	{
		title: 'Community plugins',
		blurb:
			'Opt-in weather, calculator, radar and more. Add or remove them any time with omaxian-plugins.sh.'
	},
	{
		title: 'Community apps',
		blurb:
			'Twenty standalone ports — file manager, viewers, editors, games, theme tools and local music — each its own process and launcher, not a shell plugin.'
	}
];

export interface CommunityPlugin {
	id: string;
	label: string;
	upstream: string;
	href: string;
	blurb: string;
}

// Opt-in; not installed by scripts/setup.sh, install.sh, or deploy.sh.
// Install via omaxian-install.sh TUI or scripts/install-community-plugins.sh.
export const COMMUNITY_PLUGINS: CommunityPlugin[] = [
	{
		id: 'jankeesvw.nag',
		label: 'Nag',
		upstream: 'jankeesvw/omarchy-nag',
		href: 'https://github.com/jankeesvw/omarchy-nag',
		blurb: 'Disposable alarms — type a wall-clock time and the bar counts down to it.'
	},
	{
		id: 'io.github.guiestrela.weather',
		label: 'Better Weather',
		upstream: 'guiestrela/weather',
		href: 'https://github.com/guiestrela/weather',
		blurb: 'Open-Meteo, wttr.in and RainViewer forecasts on the bar.'
	},
	{
		id: 'io.github.kaiizu.runcat',
		label: 'Running Cat',
		upstream: 'kaiizu/runningcat',
		href: 'https://github.com/kaiizu/runningcat',
		blurb: 'RunCat-style CPU cat on the bar — runs with load, sleeps when idle.'
	},
	{
		id: 'harshith.system-monitor',
		label: 'System Monitor',
		upstream: 'Harshith292002/omarchy-system-monitor',
		href: 'https://github.com/Harshith292002/omarchy-system-monitor',
		blurb: 'Low-overhead /proc and /sys dashboard with btop launch from the bar.'
	},
	{
		id: 'josh2c.protonpass',
		label: 'Proton Pass',
		upstream: 'josh2c/omarchy-protonpass',
		href: 'https://github.com/josh2c/omarchy-protonpass',
		blurb: 'Proton Pass search and copy via pass-cli — username, password, or TOTP from the bar.'
	},
	{
		id: 'omaxian-speaker-pulseaudio-calibrator',
		label: 'Speaker Calibrator (PulseAudio)',
		upstream: 'thefreshoffice/omarchy-speaker-calibrator',
		href: 'https://github.com/thefreshoffice/omarchy-speaker-calibrator',
		blurb: 'Microphone-driven parametric speaker tuning for PulseAudio.'
	},
	{
		id: 'omaxian-speaker-pipewire-calibrator',
		label: 'Speaker Calibrator (PipeWire)',
		upstream: 'thefreshoffice/omarchy-speaker-calibrator',
		href: 'https://github.com/thefreshoffice/omarchy-speaker-calibrator',
		blurb: 'Microphone-driven parametric speaker tuning for PipeWire.'
	},
	{
		id: 'io.github.adamcbrewer.voxtype-aura',
		label: 'Voxtype Aura',
		upstream: 'adamcbrewer/voxtype-aura',
		href: 'https://github.com/adamcbrewer/voxtype-aura',
		blurb: 'Theme-aware Voxtype dictation overlay for the shell.'
	},
	{
		id: 'io.github.canclini.calculator',
		label: 'Calculator',
		upstream: 'canclini/omarchy-calculator',
		href: 'https://github.com/canclini/omarchy-calculator',
		blurb: 'Spotlight-style quick calculator — result as you type, Enter copies it.'
	},
	{
		id: 'com.omastorm.radar',
		label: 'Omastorm',
		upstream: 'wesleygrimes/omastorm',
		href: 'https://github.com/wesleygrimes/omastorm',
		blurb: 'Live NEXRAD and OPERA radar in a native window (engine fetched on first open).'
	},
	{
		id: 'io.github.kristoferlund.webcam',
		label: 'Webcam Controls',
		upstream: 'kristoferlund/omarchy-webcam',
		href: 'https://github.com/kristoferlund/omarchy-webcam',
		blurb: 'V4L2 webcam preview and device controls from the bar.'
	},
	{
		id: 'alexzeitler.ytdlp',
		label: 'yt-dlp',
		upstream: 'AlexZeitler/omarchy-yt-dlp-plugin',
		href: 'https://github.com/AlexZeitler/omarchy-yt-dlp-plugin',
		blurb: 'Download queue for yt-dlp — paste a link, pick video or audio, run from the bar.'
	},
	{
		id: 'mirecad.omakeepick',
		label: 'OmaKeePick',
		upstream: 'mirecad/omakeepick',
		href: 'https://github.com/mirecad/omakeepick',
		blurb:
			'KeePass picker with Rust daemon — search a KDBX, auto-type or copy, lock state on the bar.'
	},
	{
		id: 'akshar.radio-atlas',
		label: 'Radio Atlas',
		upstream: 'AksharP5/omarchy-radio-atlas',
		href: 'https://github.com/AksharP5/omarchy-radio-atlas',
		blurb: 'World radio on a rotatable globe — play stations through the shell media controls.'
	},
	{
		id: 'io.github.borferkic.bose',
		label: 'Bose QC Ultra',
		upstream: 'borferkic/bose-omarchy',
		href: 'https://github.com/borferkic/bose-omarchy',
		blurb: 'Bose QC Ultra battery, modes and EQ over BMAP RFCOMM, using python3 and BlueZ.'
	},
	{
		id: 'io.github.dadofsambonzuki.chezmoi-hound',
		label: 'Chezmoi Hound',
		upstream: 'dadofsambonzuki/chezmoi-hound',
		href: 'https://github.com/dadofsambonzuki/chezmoi-hound',
		blurb: 'Dotfile drift count in the bar, with chezmoi commit, push and apply actions.'
	}
];

export interface CommunityApp {
	id: string;
	label: string;
	upstream: string;
	href: string;
	blurb: string;
}

// Standalone apps. Not installed by install.sh or deploy.sh; scripts/setup.sh
// installs only omaview (not with --minimal).
// Install via omaxian-install.sh TUI or scripts/install-community-apps.sh.
// Each app's install.sh downloads a pinned binary by default; --from-source builds.
// disktree currently has no pin, so it always builds from source.
export const COMMUNITY_APPS: CommunityApp[] = [
	{
		id: 'omarchy-meeting-recorder',
		label: 'Meeting Recorder',
		upstream: 'jankeesvw/omarchy-meeting-recorder',
		href: 'https://github.com/jankeesvw/omarchy-meeting-recorder',
		blurb:
			'GTK 4 recorder — system audio and each microphone on separate tracks, local whisper.cpp transcription, optional waveform on the bar.'
	},
	{
		id: 'monologue',
		label: 'Monologue',
		upstream: 'omacom/monologue',
		href: 'https://github.com/omacom/monologue',
		blurb:
			'Qt Quick webcam recorder — pick a camera and mic, Space to record, then trim and save an H.264 MP4.'
	},
	{
		id: 'signed',
		label: 'Signed',
		upstream: 'omacom/signed',
		href: 'https://github.com/omacom/signed',
		blurb:
			'Qt Quick PDF signer — place a signature, text, or a date, and save a copy. Optional self-signed seal.'
	},
	{
		id: 'disktree',
		label: 'Disktree',
		upstream: 'tobi/disktree',
		href: 'https://github.com/tobi/disktree',
		blurb:
			'GPUI treemap of what fills a disk — local directories and SSH hosts, with a review before anything is removed.'
	},
	{
		id: 'plain',
		label: 'Plain',
		upstream: 'omacom/plain',
		href: 'https://github.com/omacom/plain',
		blurb:
			'Qt Quick config/text editor — one file, Omarchy theme, careful saves. Can be set as the default editor.'
	},
	{
		id: 'omacalc',
		label: 'Omacalc',
		upstream: 'omacom/omacalc',
		href: 'https://github.com/omacom/omacalc',
		blurb: 'Simple calculator that follows the Omarchy theme and text size.'
	},
	{
		id: 'omacut',
		label: 'Omacut',
		upstream: 'omacom/omacut',
		href: 'https://github.com/omacom/omacut',
		blurb: 'Qt Quick video trimmer — trim, split and reorder clips, then export MP4 with ffmpeg.'
	},
	{
		id: 'omawrite',
		label: 'Omawrite',
		upstream: 'omacom/omawrite',
		href: 'https://github.com/omacom/omawrite',
		blurb: 'Markdown writing app with auto-save, find/replace, print, and Omarchy theme.'
	},
	{
		id: 'folio',
		label: 'Folio',
		upstream: 'omacom/folio',
		href: 'https://github.com/omacom/folio',
		blurb:
			'Qt Quick file manager — grid, list and columns, folders-first sorting, Open and Save dialogs, Open With, Space previews, archive extraction, trash and drives, Omarchy theme.'
	},
	{
		id: 'omaview',
		label: 'Omaview',
		upstream: 'omacom/omaview',
		href: 'https://github.com/omacom/omaview',
		blurb:
			'Qt Quick picture viewer and media player; the setup script installs it as the default picture viewer. Optional heif-thumbnailer covers HEIC and AVIF.'
	},
	{
		id: 'hype',
		label: 'Hype',
		upstream: 'omacom/hype',
		href: 'https://github.com/omacom/hype',
		blurb: 'Qt Quick Markdown presentations, with a visual slide editor.'
	},
	{
		id: 'cards',
		label: 'Cards',
		upstream: 'omacom/cards',
		href: 'https://github.com/omacom/cards',
		blurb: 'Qt Quick Klondike solitaire.'
	},
	{
		id: 'checkmate',
		label: 'Checkmate',
		upstream: 'omacom/checkmate',
		href: 'https://github.com/omacom/checkmate',
		blurb: 'Qt Quick 3D chess.'
	},
	{
		id: 'aether',
		label: 'Aether',
		upstream: 'omacom/aether',
		href: 'https://github.com/omacom/aether',
		blurb:
			'Wails and WebKitGTK theme maker. omarchy-theme-set honors OMARCHY_THEME_SKIP_BACKGROUND so Aether can set the background itself.'
	},
	{
		id: 'omarchy-local-ai',
		label: 'omarchy-local-ai',
		upstream: 'omacom/omarchy-local-ai',
		href: 'https://github.com/omacom/omarchy-local-ai',
		blurb:
			'systemd-free local model engine on rootless Podman. The pre-built payload is the engine tree, not one desktop binary. No Spark pairing and no tailnet sharing.'
	},
	{
		id: 'flowtunes',
		label: 'Flowtunes',
		upstream: 'omacom/flowtunes',
		href: 'https://github.com/omacom/flowtunes',
		blurb: 'Endless local music. Needs omarchy-local-ai.'
	},
	{
		id: 'fantasi',
		label: 'Fantasi',
		upstream: 'omacom/fantasi',
		href: 'https://github.com/omacom/fantasi',
		blurb:
			'Local image, video and music. Needs omarchy-local-ai. Only the music model has been run.'
	},
	{
		id: 'omareel',
		label: 'Omareel',
		upstream: 'omacom/omareel',
		href: 'https://github.com/omacom/omareel',
		blurb:
			'Qt Quick and Rust screen recorder and editor. X11 capture goes through Flatpak gpu-screen-recorder. On a single monitor the overlays stay in the capture.'
	},
	{
		id: 'omamail',
		label: 'Omamail',
		upstream: 'huacnlee/omamail',
		href: 'https://github.com/huacnlee/omamail',
		blurb:
			'Mail and calendar for Gmail, Outlook, HEY, JMAP and IMAP, with an optional bar widget. Installs upstream’s release binary.'
	},
	{
		id: 'omazed',
		label: 'Omazed',
		upstream: 'APS6/omazed',
		href: 'https://github.com/APS6/omazed',
		blurb:
			'Keeps the Zed editor’s theme in step with the Omarchy theme. Zed is installed separately.'
	}
];

/** One-shot curl|bash entry (recommended). */
export const INSTALL_ONESHOT: string[] = [
	'curl -fsSL https://raw.githubusercontent.com/aozora/omaxian/main/bootstrap.sh | bash'
];

export const QUICKSHELL_NOTE =
	'The shell needs Quickshell ≥ 0.2 (0.3.x tested). Debian 13 and Devuan Excalibur get it from backports; on older Debian or Devuan, build from source.';

export interface Shot {
	src: string;
	label: string;
	desc: string;
}

export const SHOTS: Shot[] = [
	{
		src: '/src/lib/assets/shots/menu-nebula-ridge.png',
		label: 'Menu',
		desc: 'Apps and omarchy-* commands in one launcher. Theme: Nebula Ridge.'
	},
	{
		src: '/src/lib/assets/shots/media-everforest.png',
		label: 'Media',
		desc: 'MPD alongside every MPRIS player. Theme: Everforest.'
	},
	{
		src: '/src/lib/assets/shots/settings-miasma.png',
		label: 'Settings',
		desc: 'Bar, dock, widgets and startup apps — no text editor needed. Theme: Miasma.'
	},
	{
		src: '/src/lib/assets/shots/key-bindings-retro82.png',
		label: 'Key bindings',
		desc: 'Super+K cheat-sheet of this session’s binds. Theme: Retro 82.'
	},
	{
		src: '/src/lib/assets/shots/control-panel-catpuccin.png',
		label: 'Control Panel',
		desc: 'Audio, Bluetooth, wallpaper, theme and monitors. Theme: Catppuccin.'
	}
];

export const CREDITS = [
	{ label: 'Omarchy', by: 'DHH & 37signals — the project Omaxian is based on', href: OMARCHY },
	{ label: 'Quickshell', by: 'outfoxxed — the shell toolkit', href: QUICKSHELL },
	{
		label: 'i3 base config',
		by: 'derived from Archcraft',
		href: 'https://github.com/archcraft-os/archcraft-i3wm'
	},
	{
		label: 'Devuan',
		by: 'the systemd-free Debian that Omaxian OS is built on',
		href: 'https://www.devuan.org'
	},
	{
		label: 'XLibre',
		by: 'the X server shipped by Omaxian OS',
		href: 'https://github.com/X11Libre/xserver'
	}
];
