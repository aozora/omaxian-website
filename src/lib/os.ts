// Shared content for the Omaxian OS page.
// Release metadata matches the published 0.4.4 image at download.omaxian.org/releases/0.4.4/.
// Last synced: 2026-12-20 — Omaxian OS 0.4.4 “Tato Shippuden” (shell v1.3.8, Linux 7.x and Mesa
// from excalibur-backports). Facts are from aozora/omaxian-os branch omaxian-0.4.4-published
// (README, CHANGELOG, config/optional-groups.list) and the live files.

import { SHELL_VERSION, type Shot } from '#lib/omaxian';

export const OS_REPO = 'https://github.com/aozora/omaxian-os';

export const OS_VERSION = '0.4.4';
export const OS_CODENAME = 'Tato Shippuden';
/** Filename slug for OS_CODENAME, as published in the ISO name. */
const OS_CODENAME_SLUG = 'tato-shippuden';
export const OS_BASE = 'Devuan 6 “Excalibur”';

export const OS_TAGLINE = 'A Devuan-based Linux distribution with Omaxian as the desktop';

export const OS_PITCH = `Omaxian OS is a ready-to-install system built on Devuan 6 “Excalibur”, with Omaxian shell v${SHELL_VERSION} on i3 as the only session and opinionated defaults: no systemd, the XLibre X server, PipeWire, Linux 7.x and Mesa from backports, and a curated set of apps.`;

/** Signed apt repository shipped in the images and published at apt.omaxian.org. */
export const OS_APT = {
	href: 'https://apt.omaxian.org',
	suite: 'excalibur',
	keyringHref: 'https://apt.omaxian.org/omaxian-archive-keyring.pgp',
	keyringSha256: '99988abed6c067e96e7fdc10c12a78c59193a8dff75b79bf3638ed5e2f264358',
	/** reprepro signing subkey. The primary key certifies and stays offline. */
	signingSubkey: '5CD4C2DB72E18C42DB59FD87F899ACD0AF4C4E75',
	primary: '1D8DE9AD3AFA60790333639EF45C7450C45D49A0'
};

export const OS_SCOPE =
	'Already running Debian, Devuan or Xubuntu? You only need the shell. Starting from a blank disk? This is the shortest way to the whole desktop.';

const DOWNLOAD_BASE = `https://download.omaxian.org/releases/${OS_VERSION}`;

export interface Iso {
	file: string;
	href: string;
	sha256Href: string;
	/** Published sha256 digest of the ISO file. */
	sha256: string;
	/** Published size in bytes, grouped for display (for example "3,065,659,392 bytes"). */
	bytesLabel: string;
	/** Decimal gigabytes, rounded to two places from the published byte count. */
	size: string;
	blurb: string;
	points: string[];
}

const ISO_FILE = `omaxian-${OS_VERSION}-${OS_CODENAME_SLUG}-amd64.iso`;
const ISO_BYTES = 4_265_951_232;

/** Each release is a single image. */
export const OS_ISO: Iso = {
	file: ISO_FILE,
	href: `${DOWNLOAD_BASE}/${ISO_FILE}`,
	sha256Href: `${DOWNLOAD_BASE}/${ISO_FILE}.sha256`,
	sha256: 'e7b1b25c9e182ebcd67b07722b04bbacb94f9f32d5b09113c4aae1d0c54119c2',
	bytesLabel: `${ISO_BYTES.toLocaleString('en-US')} bytes`,
	size: `${(ISO_BYTES / 1_000_000_000).toFixed(2)} GB`,
	blurb: 'Desktop, core apps and voice dictation. The optional app groups come from the network.',
	points: [
		'Optional app groups are picked in the installer and downloaded during install',
		'If you install offline, optional picks are applied by the first-boot service once online',
		'Flatpaks and AppImages are fetched on first boot. ONLYOFFICE is already on the disc',
		'VoxType voice dictation is preinstalled; its speech model downloads on first use'
	]
};

export const OS_REQUIREMENTS =
	'64-bit x86 PC (amd64), BIOS or UEFI, 2 GB RAM, 20 GB disk. Optional apps need a network.';

/** Shell steps to verify and flash a downloaded ISO. */
export const OS_VERIFY: string[] = [
	`sha256sum -c ${OS_ISO.file}.sha256`,
	`sudo dd if=${OS_ISO.file} of=/dev/sdX bs=4M status=progress oflag=sync`
];

export interface OsFeature {
	title: string;
	blurb: string;
}

export const OS_FEATURES: OsFeature[] = [
	{
		title: 'Try it before you install it',
		blurb:
			'The ISO boots into a full live session from a USB stick. Your disk is left alone until you start the installer.'
	},
	{
		title: 'A graphical installer',
		blurb:
			'Calamares, with LUKS2 disk encryption, LVM or btrfs. An encrypted install asks for the password once, on the Omaxian boot screen. It installs on BIOS and UEFI and sets up the matching GRUB.'
	},
	{
		title: 'Pick your apps at install time',
		blurb:
			'Chromium, Thunderbird, graphics, Telegram, containers and virtualization are optional groups: untick what you don’t want. Tick Wine or the developer tools (Go, nvm with Node.js, pnpm, Bun, GitHub CLI) to add them.'
	},
	{
		title: 'Strata, or Folio',
		blurb:
			'Strata is the default file manager. The installer can make Folio the default instead; both stay installed, and omaxian-default-file-manager switches later.'
	},
	{
		title: 'OmaView for pictures and video',
		blurb:
			'OmaView is the default for the image and video types its desktop file claims. It refuses PDF. vlc, imv and nsxiv are not installed. Audio opens in MyGo Music.'
	},
	{
		title: 'Typecase and MyGo Music',
		blurb:
			'Typecase is a font canvas in a Chromium window, so Chromium is in the image. MyGo Music plays audio.'
	},
	{
		title: 'Community apps and plugins',
		blurb:
			'All twenty community apps are in every home, built ahead of time, so nothing compiles on your machine. Community plugins are optional: tick them on the installer’s Community plugins page.'
	},
	{
		title: 'Kept up to date, in your home too',
		blurb:
			'After an upgrade, the shell and the bundled apps in each home folder are brought up to date at the next login. Your settings and anything you edited are left alone, and replaced files are backed up.'
	},
	{
		title: 'An app grid',
		blurb:
			'Apps in the Omaxian menu opens a searchable grid. Type to filter, move with the arrow keys, launch with Enter or a click.'
	},
	{
		title: 'Voice dictation',
		blurb:
			'VoxType is preinstalled. Super+Ctrl+V dictates to the clipboard; the speech model is downloaded the first time you use it.'
	},
	{
		title: 'A welcome window',
		blurb:
			'At the first login it explains how to add apps, set up VoxType and manage plugins. Reopen it from the Omaxian menu under Welcome.'
	},
	{
		title: 'Hardware support, without systemd',
		blurb:
			'thermald, sensors, GPU switching and Thunderbolt get sysvinit scripts that stay idle when the hardware is absent. Firmware for common Wi-Fi, Bluetooth, audio and NVIDIA hardware is included, with Intel and AMD microcode updates and drivers for many printers.'
	},
	{
		title: 'One look from boot to desktop',
		blurb: 'GRUB theme, Plymouth splash, LightDM greeter and wallpapers all match the desktop.'
	}
];

export interface StackLayer {
	layer: string;
	what: string;
	note: string;
}

/** The system from what you see down to the firmware. */
export const OS_STACK: StackLayer[] = [
	{
		layer: 'Apps',
		what: 'Twenty community apps, two browsers, and your picks',
		note: 'Brave and LibreWolf by default. Strata is the file manager. Optional groups are chosen in the installer.'
	},
	{
		layer: 'Desktop',
		what: `Omaxian shell v${SHELL_VERSION}`,
		note: 'Bar, dock, menu, panels and themes from Omarchy, drawn with Quickshell.'
	},
	{
		layer: 'Window manager',
		what: 'i3',
		note: 'The only session. There is no second desktop to fall back on, and no XFCE.'
	},
	{
		layer: 'Display',
		what: 'XLibre X server',
		note: 'X11, not Wayland.'
	},
	{
		layer: 'Audio',
		what: 'PipeWire, per user',
		note: 'No PulseAudio daemon.'
	},
	{
		layer: 'Init',
		what: 'sysvinit, eudev and elogind',
		note: 'No systemd anywhere in the image.'
	},
	{
		layer: 'Kernel',
		what: 'Linux 7.x',
		note: 'From excalibur-backports, along with Mesa and newer firmware. Unpinned within that suite. Unprivileged BPF is off.'
	},
	{
		layer: 'Base',
		what: OS_BASE,
		note: 'Debian trixie packages, managed with apt as usual.'
	},
	{
		layer: 'Boot',
		what: 'GRUB on BIOS and UEFI',
		note: 'Per-model kernel options are picked at boot from the machine’s SMBIOS data.'
	}
];

export interface OsStep {
	title: string;
	text: string;
}

export const OS_STEPS: OsStep[] = [
	{
		title: 'Download and verify',
		text: 'Download the image above, then check it against its .sha256 file.'
	},
	{
		title: 'Write it to a USB stick',
		text: 'dd works, and so does any image writer you already use. An 8 GB stick is enough.'
	},
	{
		title: 'Boot, look around, install',
		text: 'Start the live session and try the desktop. When you’re ready, the installer is in the menu.'
	}
];

export interface TermLine {
	cmd: string;
	note?: string;
}

/** Adding optional groups and apps on an installed system. */
export const OS_OPTIONAL: TermLine[] = [
	{ cmd: 'omaxian-optional', note: 'interactive menu' },
	{ cmd: 'omaxian-optional list', note: 'groups and AppImages, with status' },
	{ cmd: 'omaxian-optional install containers shotcut' },
	{ cmd: 'omaxian-optional install wine dev-go', note: 'Windows programs and Go' },
	{ cmd: 'omaxian-plugins', note: 'add or remove community plugins' }
];

export const OS_FIT = {
	yes: [
		'You like tiling window managers, or want to try one that arrives already set up.',
		'You want a Debian-family system without systemd.',
		'You prefer X11 and the tools built around it.',
		'You like the look of Omarchy but don’t run Arch or Wayland.',
		'You’d rather boot a USB stick and look around before committing a disk.'
	],
	no: [
		'You want Wayland and Hyprland. That is Omarchy itself.',
		'Your machine isn’t a 64-bit x86 PC. There are no ARM images.',
		'You rely on software that needs systemd.',
		`You want a distribution with years behind it. This is version ${OS_VERSION}.`
	]
};

export interface AppGroup {
	title: string;
	note: string;
	apps: string[];
}

export const OS_APPS: AppGroup[] = [
	{
		title: 'Always installed',
		note: 'Installed by default. Strata is the file manager; the installer can pick Folio instead.',
		apps: [
			'Strata',
			'Folio',
			'OmaView',
			'MyGo Music',
			'Typecase',
			'Disktree',
			'Monologue',
			'Omacalc',
			'Omacut',
			'Meeting Recorder',
			'Omawrite',
			'Omamail',
			'Plain',
			'Signed',
			'Aether',
			'Cards',
			'Checkmate',
			'Hype',
			'Omareel',
			'Flowtunes',
			'Fantasi',
			'omarchy-local-ai',
			'Omazed',
			'Brave',
			'LibreWolf',
			'KeePassXC',
			'mpv',
			'qBittorrent',
			'FileZilla',
			'Remmina',
			'Timeshift',
			'GParted',
			'Synaptic',
			'Flameshot',
			'btop',
			'Tor Browser launcher',
			'yt-dlp'
		]
	},
	{
		title: 'Community plugins',
		note: 'On the disc, none ticked by default. Pick them in the installer, or later from Setup > Plugins > Change installed plugins.',
		apps: [
			'Nag',
			'Better Weather',
			'Running Cat',
			'System Monitor',
			'Proton Pass',
			'Speaker Calibrator (PipeWire)',
			'Speaker Calibrator (PulseAudio)',
			'Voxtype Aura',
			'Calculator',
			'Omastorm',
			'Webcam Controls',
			'yt-dlp',
			'OmaKeePick',
			'Radio Atlas',
			'Bose QC Ultra',
			'Chezmoi Hound'
		]
	},
	{
		title: 'Optional groups',
		note: 'Chosen in the installer. Ticked by default, except those named as unticked.',
		apps: [
			'Chromium',
			'Thunderbird',
			'GIMP, Inkscape and Krita',
			'Telegram',
			'Discord',
			'Packet',
			'Gear Lever',
			'Podman, Buildah and Distrobox',
			'QEMU/KVM, virt-manager and GNOME Boxes',
			'ElecWhat, LocalSend, MarkText and Obsidian',
			'Cursor, Grok Bot, Rebased, RustDesk, Shotcut and Teams for Linux (unticked)',
			'Wine (unticked)',
			'Developer Tools: Go, nvm with Node.js, pnpm, Bun and GitHub CLI (unticked)'
		]
	},
	{
		title: 'Flatpaks and AppImages',
		note: 'Flatpaks come from Flathub and AppImages are downloaded at first boot. ONLYOFFICE is bundled in the image.',
		apps: [
			'Discord',
			'Telegram',
			'Zoom',
			'Packet',
			'Gear Lever',
			'Proton Mail Bridge',
			'Podman Desktop',
			'GPU Screen Recorder',
			'ONLYOFFICE',
			'Obsidian',
			'LocalSend',
			'ElecWhat',
			'MarkText',
			'BleachBit',
			'Task Manager',
			'OpenRA'
		]
	}
];

export interface OsReleaseNote {
	version: string;
	points: string[];
}

/** Newest first. Describes what changed in a point release; the rest of this file describes the current images. */
export const OS_RELEASE_NOTES: OsReleaseNote[] = [
	{
		version: '0.4.4',
		points: [
			`Omaxian shell v${SHELL_VERSION}, synced to Omarchy 4.6.1.`,
			'GTK and Qt applications follow the light or dark mode of the theme, live. Dark is the default, and a GTK theme you chose yourself is kept.',
			'Synaptic is preinstalled, and Strata is updated to 1.4.0.',
			'Developer Tools adds the GitHub CLI (gh), from GitHub’s apt repository.',
			'Fixed: an AppImage integrated by Gear Lever was listed twice in the app menu.',
			'Fixed: AppImages added after installation were missing from the menu and from Gear Lever. Affected ones are repaired at the next login.',
			`Signed apt at ${OS_APT.href}, suite ${OS_APT.suite}: omaxian-base 0.4.4, omaxian-session 1.3.8-1, omaxian-voxtype 1.3.2-2, omaxian-strata 1.4.0-1, mygo-music 0.1.26.`
		]
	},
	{
		version: '0.4.3',
		points: [
			'Omaxian shell v1.3.5, synced to Omarchy 4.6.1: icon sets install and remove from the menu, and repeated Bluetooth names are grouped.',
			'The installer offers Wine (WineHQ stable) and Developer Tools: Go, nvm with Node.js LTS, pnpm and Bun. They are downloaded after installation; omaxian-optional adds them later.',
			'More hardware works out of the box: firmware for MediaTek, Qualcomm Atheros, Broadcom and older Marvell wireless, and for NVIDIA graphics with nouveau.',
			'Intel and AMD CPU microcode updates are installed.',
			'Printer drivers for Brother lasers, Epson inkjets and many other models, next to the HP ones.',
			'Apps: the new Omazed (Zed theme sync), omarchy-local-ai 0.25.0, Disktree 1.6.0, Omamail 0.15.2 and Folio 0.8.7.',
			'Fixed: ticking an extra app or a community plugin in the installer now installs it. Since 0.4.0 the choice was silently ignored.',
			'32-bit libraries for Wine and Steam now come from backports, so they install next to the newer Mesa and PipeWire.',
			'The deprecated sysstats bar widget, feh and radeontop are no longer installed.',
			'Installed systems get the new firmware, microcode and printer drivers with sudo apt update && sudo apt upgrade.',
			`Signed apt at ${OS_APT.href}, suite ${OS_APT.suite}: omaxian-base 0.4.3, omaxian-session 1.3.5-1, omaxian-voxtype 1.3.2-2, omaxian-strata 1.2.2-2, mygo-music 0.1.26.`
		]
	},
	{
		version: '0.4.2',
		points: [
			'Omaxian shell v1.3.3, synced to Omarchy 4.6.0: a transparent bar by default, dock visibility modes, a new logo and wordmark.',
			'Upgrades now update existing users too. At the next login the shell and bundled apps in your home are refreshed. Settings are never touched, and one edited shell file keeps your whole shell as it is. Replaced files go to ~/.local/state/omaxian/home-backup.',
			'Apps: omarchy-local-ai 0.22.0, Omawrite 0.7.9, and newer Checkmate, Fantasi, Flowtunes and Folio. Omamail is now an app instead of a plugin.',
			'Encrypted installs ask for the disk password once, on a new boot screen, and use LUKS2. Erase disk, Replace a partition and Install alongside make a separate, unencrypted 1 GiB /boot, so the kernel and initramfs are not encrypted. Systems already installed keep their partitions.',
			'Compressed swap in RAM (zram), ntsync for Wine and Proton, and 4 GiB shader caches.',
			'Hardware video decode and encode for Brave and Chromium, and AMD GPUs show up in btop.',
			'With Folio as the default file manager, other apps’ Open and Save dialogs are Folio too.',
			'Users are no longer in the input group, which let any program read every keyboard. Omareel needs it to record clicks and keystrokes: sudo adduser $USER input, then log in again.',
			`Signed apt at ${OS_APT.href}, suite ${OS_APT.suite}: omaxian-base 0.4.2, omaxian-session 1.3.3-1, omaxian-voxtype 1.3.2-2, omaxian-strata 1.2.2-2, mygo-music 0.1.26.`
		]
	},
	{
		version: '0.4.1',
		points: [
			'Omaxian shell v1.3.2: an app grid under Menu > Apps, the Chezmoi Hound plugin, Folio 0.7.6 and Meeting Recorder 1.9.0.',
			'One ISO. The separate full image is gone.',
			'VoxType 1.3.2 is preinstalled; the speech model is downloaded on first use.',
			'A welcome window opens at the first login of an installed system.',
			'Setup > Plugins > Change installed plugins adds or removes community plugins.',
			'Fixed: the installer’s support and known-issues buttons open the browser, and “Add optional apps” no longer closes at once.',
			'Packages in the signed apt repository: omaxian-base 0.4.1, omaxian-session 1.3.2-1, omaxian-voxtype 1.3.2-1.'
		]
	},
	{
		version: '0.4',
		points: [
			'The codename is now Tato Shippuden.',
			'A Community plugins page in the installer. The live session loads only the shell’s default plugins.',
			'Add optional apps in the menu is now a searchable, multi-select terminal picker in your theme colors.',
			'ymuse, viewnior and the G4Music Flatpak are removed.',
			'Wi-Fi power saving is off, the system does not suspend when idle, and closing the lid on external power does nothing.',
			'Fixed: apt no longer warns about the binary-all index of the Omaxian repository.'
		]
	}
];

export const OS_NOTES: string[] = [
	'The live session logs in as user omaxian, in English. You can pick another language in the Calamares installer.',
	'Man pages and docs are left off the live image. On an installed system, sudo omaxian-restore-docs puts them back.',
	'Voice dictation (VoxType) needs an x86-64-v2 CPU. On older CPUs it exits with a clear message.'
];

export const OS_SHOTS: Shot[] = [
	{
		src: '/src/lib/assets/os-shots/grub-menu.png',
		label: 'Boot menu',
		desc: 'Themed GRUB on the live ISO: try or install, BIOS and UEFI.'
	},
	{
		src: '/src/lib/assets/os-shots/installer-welcome.png',
		label: 'Installer',
		desc: 'Calamares, running inside the live Omaxian session.'
	},
	{
		src: '/src/lib/assets/os-shots/installer-apps.png',
		label: 'Applications',
		desc: 'Optional app groups, picked at install time.'
	},
	{
		src: '/src/lib/assets/os-shots/installer-slideshow.png',
		label: 'Installing',
		desc: 'sysvinit, XLibre, i3 and Quickshell. No systemd.'
	},
	{
		src: '/src/lib/assets/os-shots/boot-splash.png',
		label: 'Boot splash',
		desc: 'The Plymouth “omaxian” theme.'
	},
	{
		src: '/src/lib/assets/os-shots/greeter.png',
		label: 'Greeter',
		desc: 'LightDM greeter, themed to match.'
	},
	{
		src: '/src/lib/assets/os-shots/desktop.png',
		label: 'Desktop',
		desc: 'The installed system: the Omaxian shell on i3.'
	},
	{
		src: '/src/lib/assets/os-shots/welcome.png',
		label: 'Welcome',
		desc: 'At the first login: add apps, set up voice dictation, manage plugins.'
	}
];
