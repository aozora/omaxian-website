// Shared content for the Omaxian OS page.
// Release metadata matches the published 0.3 images at download.omaxian.org/releases/0.3/.
// Last synced: 2026-11-27 — Omaxian OS 0.3 “Space Cat” (shell v1.2.4, Linux 7.x and Mesa
// from excalibur-backports). Facts are from aozora/omaxian-os branch omaxian-os-build
// (README, docs/test-report-0.3.md, docs/signing-key.md, merged PR #2) and the live files.

import { SHELL_VERSION, type Shot } from '#lib/omaxian';

export const OS_REPO = 'https://github.com/aozora/omaxian-os';

export const OS_VERSION = '0.3';
export const OS_CODENAME = 'Space Cat';
/** Filename slug for OS_CODENAME, as published in the ISO names. */
const OS_CODENAME_SLUG = 'space-cat';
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
	id: 'base' | 'full';
	label: string;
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

function formatBytes(bytes: number): string {
	return `${bytes.toLocaleString('en-US')} bytes`;
}

function formatGigabytes(bytes: number): string {
	return `${(bytes / 1_000_000_000).toFixed(2)} GB`;
}

function isoFile(id: Iso['id']): string {
	return `omaxian-${id}-${OS_VERSION}-${OS_CODENAME_SLUG}-amd64.iso`;
}

function iso(
	id: Iso['id'],
	label: string,
	bytes: number,
	sha256: string,
	blurb: string,
	points: string[]
): Iso {
	const file = isoFile(id);
	return {
		id,
		label,
		file,
		href: `${DOWNLOAD_BASE}/${file}`,
		sha256Href: `${DOWNLOAD_BASE}/${file}.sha256`,
		sha256,
		bytesLabel: formatBytes(bytes),
		size: formatGigabytes(bytes),
		blurb,
		points
	};
}

export const ISOS: Iso[] = [
	iso(
		'base',
		'Base',
		3_610_511_360,
		'a68c7a72a0ece8c747636b14b30529138c0f458f44af616d2edfc7fd0ac51550',
		'Desktop and core apps. The rest comes from the network.',
		[
			'Optional app groups are picked in the installer and downloaded during install',
			'If you install offline, optional picks are applied by the first-boot service once online',
			'Flatpaks and AppImages are fetched on first boot. ONLYOFFICE is already on the disc'
		]
	),
	iso(
		'full',
		'Full',
		9_342_722_048,
		'74622811ae8a41d3bae66b87c6c8bb07e6335402d0a2bbe8410337cd0c16088c',
		'Everything on the disc. Installs without a network.',
		[
			'Offline package pool for every optional app group',
			'Flatpaks preinstalled, and the bundled AppImages copied in at first login',
			'OpenRA content for Tiberian Dawn, Dune 2000 and Red Alert',
			'Extra opt-in group: voice dictation (VoxType)'
		]
	)
];

export const OS_REQUIREMENTS =
	'64-bit x86 PC (amd64), BIOS or UEFI, 2 GB RAM, 20 GB disk. Base ISO installs want a network.';

/** Combined checksum file for every image in this release. */
export const OS_SHA256SUMS_HREF = `${DOWNLOAD_BASE}/SHA256SUMS`;

/** Shell steps to verify and flash a downloaded ISO. */
export const OS_VERIFY: string[] = [
	`sha256sum -c ${isoFile('base')}.sha256`,
	`sudo dd if=${isoFile('base')} of=/dev/sdX bs=4M status=progress oflag=sync`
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
			'Calamares, with disk encryption, LVM or btrfs. It installs on BIOS and UEFI and sets up the matching GRUB.'
	},
	{
		title: 'Pick your apps at install time',
		blurb:
			'Chromium, Thunderbird, graphics, Telegram, containers and virtualization are optional groups. Untick what you don’t want.'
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
			'Typecase is a font canvas in a Chromium window, so Chromium is in the base image. MyGo Music plays audio.'
	},
	{
		title: 'Community apps and plugins',
		blurb:
			'All eighteen community apps are in every home, from sha256-pinned pre-built binaries, including Flowtunes, Fantasi and omarchy-local-ai. Community plugins are seeded and enabled. The PulseAudio speaker calibrator is seeded and left off, because the session is PipeWire.'
	},
	{
		title: 'Laptop hardware, without systemd',
		blurb:
			'thermald, sensors, GPU switching and Thunderbolt get sysvinit scripts that stay idle when the hardware is absent. Intel, Cirrus and SOF audio firmware comes from backports.'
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
		what: 'Eighteen community apps, two browsers, and your picks',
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
		text: 'Pick an image above, then check it against its .sha256 file.'
	},
	{
		title: 'Write it to a USB stick',
		text: 'dd works, and so does any image writer you already use. 4 GB is enough for Base, 16 GB for Full.'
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
	{ cmd: 'omaxian-optional install containers shotcut' }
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
			'Brave',
			'LibreWolf',
			'KeePassXC',
			'mpv',
			'qBittorrent',
			'FileZilla',
			'Remmina',
			'Timeshift',
			'GParted',
			'Flameshot',
			'btop',
			'Tor Browser launcher',
			'yt-dlp'
		]
	},
	{
		title: 'Community plugins',
		note: 'Seeded into every home and enabled. The PulseAudio speaker calibrator is seeded and left off.',
		apps: [
			'Nag',
			'Better Weather',
			'Running Cat',
			'System Monitor',
			'Proton Pass',
			'Speaker Calibrator (PipeWire)',
			'Speaker Calibrator (PulseAudio)',
			'Omamail',
			'Voxtype Aura',
			'Calculator',
			'Omastorm',
			'Webcam Controls',
			'yt-dlp',
			'OmaKeePick',
			'Radio Atlas',
			'Bose QC Ultra'
		]
	},
	{
		title: 'Optional groups',
		note: 'Chosen in the installer. Ticked by default, except the extra apps named as unticked.',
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
			'Cursor, Grok Bot, Rebased, RustDesk, Shotcut and Teams for Linux (unticked)'
		]
	},
	{
		title: 'Flatpaks and AppImages',
		note: 'Flatpaks come from Flathub at first boot, and are preinstalled on the full ISO. ONLYOFFICE is bundled in both images. OpenRA content is on the full ISO only.',
		apps: [
			'Discord',
			'Telegram',
			'Zoom',
			'Packet',
			'Gear Lever',
			'Proton Mail Bridge',
			'Podman Desktop',
			'GPU Screen Recorder',
			'g4music',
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
		version: '0.3',
		points: [
			`Omaxian shell v${SHELL_VERSION}. v1.2.3 and v1.2.4 are both released; these images ship v1.2.4. 0.2.1 shipped shell v1.2.2. The codename is still Space Cat.`,
			'Linux 7.x and Mesa come from excalibur-backports, unpinned within that suite, so the build takes whatever that suite has.',
			'Strata 1.2.2 is the default file manager. The installer can still choose Folio; both stay installed.',
			'OmaView is the default for the image and video types it claims, and it refuses PDF. vlc, imv and nsxiv are not installed. Audio types open in MyGo Music. Typecase, a Chromium app window, is installed, so Chromium is in the base image.',
			'Eighteen community apps install from sha256-pinned pre-built binaries, including Flowtunes, Fantasi and omarchy-local-ai. Community plugins are seeded and enabled. The PulseAudio speaker calibrator is seeded and left off.',
			'The full ISO bundles OpenRA content for Tiberian Dawn, Dune 2000 and Red Alert. The base ISO does not.',
			`Signed apt at ${OS_APT.href}, suite ${OS_APT.suite}: omaxian-base 0.3, omaxian-session 1.2.4-2, omaxian-strata 1.2.2-1, mygo-music 0.1.26. Keyring sha256 ${OS_APT.keyringSha256}. Signing subkey ${OS_APT.signingSubkey} (primary ${OS_APT.primary}).`
		]
	}
];

export const OS_NOTES: string[] = [
	'The live session logs in as user omaxian, in English. You can pick another language in the Calamares installer.',
	'Man pages and docs are left off the live image. On an installed system, sudo omaxian-restore-docs puts them back.',
	'Voice dictation (VoxType) on the full ISO needs an x86-64-v2 CPU. On older CPUs it refuses to install, cleanly.'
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
	}
];
