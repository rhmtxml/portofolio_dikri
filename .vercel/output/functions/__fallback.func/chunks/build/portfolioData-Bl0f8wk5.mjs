import { s as stateDiagnostics, a as useNuxtApp, t as tryUseNuxtApp, v as vforBound } from '../virtual/entry.mjs';
import { K as computed, y as toRef, Z as onScopeDispose, C as isRef, v as getCurrentScope, _ as ssrRenderList$1, I as h } from '../_/vue.mjs';

// node_modules/nuxt/dist/app/composables/state.js
var useStateKeyPrefix = "$s";
function useState(...args) {
	const autoKey = typeof args[args.length - 1] === "string" ? args.pop() : void 0;
	if (typeof args[0] !== "string") args.unshift(autoKey);
	const [_key, init] = args;
	if (!_key || typeof _key !== "string") throw stateDiagnostics.NUXT_E7009({ key: _key });
	if (init !== void 0 && typeof init !== "function") throw stateDiagnostics.NUXT_E7007({ type: typeof init });
	const key = useStateKeyPrefix + _key;
	const nuxtApp = useNuxtApp();
	const state = toRef(nuxtApp.payload.state, key);
	if (init) {
		const inits = nuxtApp._state[key] ||= /* @__PURE__ */ new Map();
		const scope = getCurrentScope();
		if (!inits.has(scope)) {
			inits.set(scope, init);
			if (scope) onScopeDispose(() => {
				inits.delete(scope);
				if (!inits.size && nuxtApp._state[key] === inits) delete nuxtApp._state[key];
			});
		}
	}
	if (state.value === void 0 && init) {
		const initialValue = init();
		if (isRef(initialValue)) {
			nuxtApp.payload.state[key] = initialValue;
			return state;
		}
		state.value = initialValue;
	}
	return state;
}
// app/composables/useSitePreferences.ts
var dictionary = {
	id: {
		navHome: "Beranda",
		navAbout: "Tentang",
		navSkills: "Keahlian",
		navProjects: "Proyek",
		navExperience: "Pengalaman",
		navContact: "Kontak",
		downloadCv: "Unduh CV",
		contactMe: "Hubungi Saya",
		exploreProjects: "Lihat Proyek",
		aboutEyebrow: "Tentang Saya",
		aboutTitle: "Profil, Minat & Arah Tujuan",
		educationLabel: "Pendidikan",
		focusLabel: "Fokus Utama",
		interestsLabel: "Minat",
		goalLabel: "Cita-Cita",
		skillsEyebrow: "Keahlian",
		skillsTitle: "Keahlian Teknis & Pengembangan",
		allFilter: "Semua",
		skillFrontend: "Frontend",
		skillBackend: "Backend",
		skillProgramming: "Pemrograman",
		skillDatabase: "Database",
		skillUiUx: "Desain UI/UX",
		skillTools: "Tools & Teknologi",
		skillLevel: "Kemampuan",
		projectsEyebrow: "Karya & Proyek",
		projectsTitle: "Proyek Pilihan",
		projectSearch: "Cari proyek atau teknologi...",
		projectDetails: "Detail Proyek",
		closeProjectDetails: "Tutup detail proyek",
		liveDemo: "Demo Langsung",
		sourceCode: "Kode Sumber",
		experienceEyebrow: "Perjalanan",
		experienceTitle: "Pengalaman & Sertifikat",
		experienceTab: "Pengalaman",
		certificatesTab: "Sertifikat & Prestasi",
		certificatesEyebrow: "Pencapaian",
		certificatesTitle: "Sertifikat & Prestasi",
		organizationType: "Organisasi",
		internshipType: "PKL",
		contactEyebrow: "Kontak",
		contactTitle: "Mari Terhubung",
		contactSubtitle: "Pilih kanal sosial untuk menghubungi dan terhubung denganku.",
		nameLabel: "Nama Lengkap",
		namePlaceholder: "Masukkan nama kamu",
		emailLabel: "Email",
		emailPlaceholder: "nama@email.com",
		copyEmail: "Salin alamat email",
		emailCopied: "Email tersalin",
		copy: "Salin",
		copied: "Tersalin",
		messageLabel: "Pesan",
		messagePlaceholder: "Tulis pesan atau diskusi yang ingin disampaikan...",
		messageFrom: "Pesan dari",
		fromLabel: "Dari",
		sendMessage: "Kirim Pesan",
		sentNotice: "Pesan sudah disiapkan. Kamu juga bisa langsung menghubungi lewat WhatsApp atau Instagram.",
		invalidForm: "Lengkapi nama, alamat email yang valid, dan pesan minimal 6 karakter.",
		missingContactEmail: "Alamat email tujuan belum diatur. Silakan hubungi melalui kanal sosial.",
		draftReady: "Draft pesan dibuka di aplikasi email. Pesan belum terkirim sampai kamu mengirimkannya.",
		clipboardFailed: "Email tidak dapat disalin. Silakan salin alamatnya secara manual.",
		footerBuilt: "Dibuat dengan Semangat & Dedikasi",
		switchToLight: "Mode Terang",
		switchToDark: "Mode Gelap",
		switchToEnglish: "Ganti bahasa ke Inggris",
		switchToIndonesian: "Ganti bahasa ke Indonesia",
		toggleNavigation: "Buka atau tutup menu navigasi"
	},
	en: {
		navHome: "Home",
		navAbout: "About",
		navSkills: "Skills",
		navProjects: "Projects",
		navExperience: "Experience",
		navContact: "Contact",
		downloadCv: "Download CV",
		contactMe: "Contact Me",
		exploreProjects: "View Projects",
		aboutEyebrow: "About Me",
		aboutTitle: "Profile, Interests & Vision",
		educationLabel: "Education",
		focusLabel: "Main Focus",
		interestsLabel: "Interests",
		goalLabel: "Goals",
		skillsEyebrow: "Skills",
		skillsTitle: "Technical & Development Skills",
		allFilter: "All",
		skillFrontend: "Frontend",
		skillBackend: "Backend",
		skillProgramming: "Programming",
		skillDatabase: "Database",
		skillUiUx: "UI/UX Design",
		skillTools: "Tools & Technologies",
		skillLevel: "Skill Level",
		projectsEyebrow: "Work & Projects",
		projectsTitle: "Featured Projects",
		projectSearch: "Search projects or technologies...",
		projectDetails: "Project Details",
		closeProjectDetails: "Close project details",
		liveDemo: "Live Demo",
		sourceCode: "Source Code",
		experienceEyebrow: "Journey",
		experienceTitle: "Experience & Certificates",
		experienceTab: "Experience",
		certificatesTab: "Certificates & Achievements",
		certificatesEyebrow: "Achievements",
		certificatesTitle: "Certificates & Achievements",
		organizationType: "Organization",
		internshipType: "Internship",
		contactEyebrow: "Contact",
		contactTitle: "Get In Touch",
		contactSubtitle: "Choose a social channel to get in touch and connect with me.",
		nameLabel: "Full Name",
		namePlaceholder: "Enter your name",
		emailLabel: "Email",
		emailPlaceholder: "name@email.com",
		copyEmail: "Copy email address",
		emailCopied: "Email copied",
		copy: "Copy",
		copied: "Copied",
		messageLabel: "Message",
		messagePlaceholder: "Write your message or inquiry...",
		messageFrom: "Message from",
		fromLabel: "From",
		sendMessage: "Send Message",
		sentNotice: "Message ready. You can also reach out directly via WhatsApp or Instagram.",
		invalidForm: "Enter your name, a valid email address, and a message of at least 6 characters.",
		missingContactEmail: "The recipient email has not been configured. Please use a social contact link.",
		draftReady: "A draft was opened in your email app. It has not been sent until you send it there.",
		clipboardFailed: "Could not copy the email. Please copy the address manually.",
		footerBuilt: "Built with Passion & Dedication",
		switchToLight: "Light Mode",
		switchToDark: "Dark Mode",
		switchToEnglish: "Switch language to English",
		switchToIndonesian: "Switch language to Indonesian",
		toggleNavigation: "Toggle navigation menu"
	}
};
function useSitePreferences() {
	const theme = useState("wm-site-theme", () => "dark");
	const lang = useState("wm-site-lang", () => "id");
	const initPreferences = () => {};
	const setTheme = (value) => {
		theme.value = value;
	};
	const toggleTheme = () => {
		setTheme(theme.value === "dark" ? "light" : "dark");
	};
	const setLang = (value) => {
		lang.value = value;
	};
	const toggleLang = () => {
		setLang(lang.value === "id" ? "en" : "id");
	};
	return {
		theme,
		lang,
		t: computed(() => dictionary[lang.value]),
		initPreferences,
		setTheme,
		toggleTheme,
		setLang,
		toggleLang
	};
}
// app/composables/useWildMotion.ts
var useWildMotion = () => {
	const showNatureEffects = useState("wm-effects", () => true);
	const soundEnabled = useState("wm-sound", () => false);
	const getTimeGreeting = () => {
		const hour = (/* @__PURE__ */ new Date()).getHours();
		if (hour >= 4 && hour < 11) return "Selamat pagi — siap mulai hari dengan energi segar";
		if (hour >= 11 && hour < 15) return "Selamat siang — tetap fokus & terukur";
		if (hour >= 15 && hour < 18) return "Selamat sore — waktu ideal untuk gerak & eksplorasi";
		return "Selamat malam — tenang di alam, tajam berkarya";
	};
	const playSoftChime = (freq = 528) => {
		if (!soundEnabled.value || true) return;
	};
	const observeReveals = () => {};
	const attachPointerMotion = (container) => {
		return () => {};
	};
	return {
		showNatureEffects,
		soundEnabled,
		getTimeGreeting,
		playSoftChime,
		observeReveals,
		attachPointerMotion
	};
};
// node_modules/lucide-vue-next/dist/esm/shared/src/utils/hasA11yProp.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var hasA11yProp = (props) => {
	for (const prop in props) if (prop.startsWith("aria-") || prop === "role" || prop === "title") return true;
	return false;
};
// node_modules/lucide-vue-next/dist/esm/shared/src/utils/isEmptyString.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var isEmptyString = (value) => value === "";
// node_modules/lucide-vue-next/dist/esm/shared/src/utils/mergeClasses.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
	return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
// node_modules/lucide-vue-next/dist/esm/shared/src/utils/toKebabCase.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
// node_modules/lucide-vue-next/dist/esm/shared/src/utils/toCamelCase.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toCamelCase = (string) => string.replace(/^([A-Z])|[\s-_]+(\w)/g, (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase());
// node_modules/lucide-vue-next/dist/esm/shared/src/utils/toPascalCase.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toPascalCase = (string) => {
	const camelCase = toCamelCase(string);
	return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
// node_modules/lucide-vue-next/dist/esm/defaultAttributes.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var defaultAttributes = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
};
// node_modules/lucide-vue-next/dist/esm/Icon.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Icon = ({ name, iconNode, absoluteStrokeWidth, "absolute-stroke-width": absoluteStrokeWidthKebabCase, strokeWidth, "stroke-width": strokeWidthKebabCase, size = defaultAttributes.width, color = defaultAttributes.stroke, ...props }, { slots }) => {
	return h("svg", {
		...defaultAttributes,
		...props,
		width: size,
		height: size,
		stroke: color,
		"stroke-width": isEmptyString(absoluteStrokeWidth) || isEmptyString(absoluteStrokeWidthKebabCase) || absoluteStrokeWidth === true || absoluteStrokeWidthKebabCase === true ? Number(strokeWidth || strokeWidthKebabCase || defaultAttributes["stroke-width"]) * 24 / Number(size) : strokeWidth || strokeWidthKebabCase || defaultAttributes["stroke-width"],
		class: mergeClasses("lucide", props.class, ...name ? [`lucide-${toKebabCase(toPascalCase(name))}-icon`, `lucide-${toKebabCase(name)}`] : ["lucide-icon"]),
		...!slots.default && !hasA11yProp(props) && { "aria-hidden": "true" }
	}, [...iconNode.map((child) => h(...child)), ...slots.default ? [slots.default()] : []]);
};
// node_modules/lucide-vue-next/dist/esm/createLucideIcon.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var createLucideIcon = (iconName, iconNode) => (props, { slots, attrs }) => h(Icon, {
	...attrs,
	...props,
	iconNode,
	name: iconName
}, slots);
// node_modules/lucide-vue-next/dist/esm/icons/clock.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Clock = createLucideIcon("clock", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}], ["path", {
	d: "M12 6v6l4 2",
	key: "mmk7yg"
}]]);
// node_modules/lucide-vue-next/dist/esm/icons/folder-kanban.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FolderKanban = createLucideIcon("folder-kanban", [
	["path", {
		d: "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z",
		key: "1fr9dc"
	}],
	["path", {
		d: "M8 10v4",
		key: "tgpxqk"
	}],
	["path", {
		d: "M12 10v2",
		key: "hh53o1"
	}],
	["path", {
		d: "M16 10v6",
		key: "1d6xys"
	}]
]);
// node_modules/lucide-vue-next/dist/esm/icons/github.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Github = createLucideIcon("github", [["path", {
	d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
	key: "tonef"
}], ["path", {
	d: "M9 18c-4.51 2-5-2-7-2",
	key: "9comsn"
}]]);
// node_modules/lucide-vue-next/dist/esm/icons/instagram.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Instagram = createLucideIcon("instagram", [
	["rect", {
		width: "20",
		height: "20",
		x: "2",
		y: "2",
		rx: "5",
		ry: "5",
		key: "2e1cvw"
	}],
	["path", {
		d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",
		key: "9exkf1"
	}],
	["line", {
		x1: "17.5",
		x2: "17.51",
		y1: "6.5",
		y2: "6.5",
		key: "r4j83e"
	}]
]);
// node_modules/nuxt/dist/app/components/render-list.js
function bound(source) {
	if (typeof source === "number" && source > 1e4 && tryUseNuxtApp()?.ssrContext?.islandContext) return vforBound(source);
	return source;
}
/**
* `ssrRenderList` from `vue/server-renderer`, with numeric sources clamped to
* `MAX_VFOR_LENGTH` while rendering a server component or island.
*
* @internal
*/
function ssrRenderList(source, renderItem) {
	ssrRenderList$1(bound(source), renderItem);
}
// app/data/portfolioData.ts
var portfolioData = {
	brand: {
		mark: "WILD MOTION",
		tagline: "WILD MOTION — WHERE NATURE MEETS PERFORMANCE",
		taglineEn: "WILD MOTION — WHERE NATURE MEETS PERFORMANCE",
		heroPill: "PASSION • PERFORMANCE • NATURE"
	},
	owner: {
		name: "Dikri Nur Rohmat",
		fullName: "Dikri Nur Rohmat",
		classAndMajor: "Kelas XII RPL 1 • SMK Assalaam Bandung",
		classAndMajorEn: "Grade XII Software Engineering (RPL) 1 • SMK Assalaam Bandung",
		roles: [
			"Creative Developer & Nature Enthusiast",
			"Athletic Mind & Future Founder",
			"Sport, Flora, Fauna & Nature Explorer"
		],
		rolesEn: [
			"Creative Developer & Nature Enthusiast",
			"Athletic Mind & Future Founder",
			"Sport, Flora, Fauna & Nature Explorer"
		],
		bio: "Siswa kelas XII RPL 1 di SMK Assalaam Bandung dengan minat menjadi atlet di bidang olahraga, serta ketertarikan pada pengembangan aplikasi, game, dan alam.",
		bioEn: "Grade XII Software Engineering student at SMK Assalaam Bandung with an interest in becoming an athlete, a goal to build his own company, and a passion for app development, games, and nature.",
		education: "SMP Bina Negara 2 Baleendah — SMK Assalaam Bandung (XII RPL 1)",
		educationEn: "SMP Bina Negara 2 Baleendah — SMK Assalaam Bandung (Grade XII RPL)",
		focusSummary: "Rekayasa Perangkat Lunak",
		focusSummaryEn: "Software Engineering",
		interests: "Berolahraga, minat menjadi atlet, eksplorasi game, serta alam",
		interestsEn: "Sports, athletic ambition, game exploration, and nature",
		futureGoal: "Berkarya sebagai atlet di bidang olahraga dan membangun perusahaan sendiri",
		futureGoalEn: "Compete as an athlete in sports and build my own company",
		avatarUrl: "/images/dikri.jpg",
		cvUrl: ""
	},
	contact: {
		email: "",
		instagram: "https://www.instagram.com/__rhm4txml/",
		instagramHandle: "__rhm4txml",
		github: "https://github.com/rhmtxml",
		whatsapp: "https://wa.me/6282295374903",
		whatsappNumber: "082295374903"
	},
	experiences: [{
		id: "pkl-cyberlabs",
		role: "Full-Stack Developer (PKL)",
		roleEn: "Full-Stack Developer (Internship)",
		organization: "CyberLabs",
		period: "3 Bulan",
		periodEn: "3 Months",
		type: "PKL",
		description: "Menjalani Praktik Kerja Lapangan (PKL) selama 3 bulan di CyberLabs dengan peran sebagai full-stack.",
		descriptionEn: "Completed a 3-month internship (PKL) at CyberLabs working as a full-stack developer."
	}, {
		id: "osis-smp",
		role: "Ketua OSIS",
		roleEn: "Student Council President (OSIS)",
		organization: "SMP Bina Negara 2 Baleendah",
		period: "Masa Jabatan SMP",
		periodEn: "Junior High School Term",
		type: "Organisasi",
		description: "Mengemban tanggung jawab sebagai Ketua OSIS di SMP Bina Negara 2 Baleendah.",
		descriptionEn: "Served as Student Council President (Ketua OSIS) at SMP Bina Negara 2 Baleendah."
	}],
	certificates: [{
		id: "cert-placeholder-1",
		title: "Placeholder Sertifikat / Prestasi (Siap Diisi)",
		titleEn: "Certificate / Achievement Placeholder (Ready to Fill)",
		issuer: "Penyelenggara / Sekolah / Lembaga",
		issuerEn: "Organizer / School / Institution",
		year: "2026",
		statusNote: "Bagian ini siap diisi dengan sertifikat atau prestasi asli kamu.",
		statusNoteEn: "This section is ready to be filled with your actual certificates or achievements."
	}],
	skills: [
		{
			name: "Vue.js",
			nameEn: "Vue.js",
			category: "Frontend Development",
			note: "Membangun antarmuka komponen reaktif, state, dan alur halaman web.",
			noteEn: "Building reactive UI components, state logic, and interactive web views."
		},
		{
			name: "Nuxt.js",
			nameEn: "Nuxt.js",
			category: "Frontend Development",
			note: "Pengembangan aplikasi web modern berbasis Vue dengan routing & struktur terorganisir.",
			noteEn: "Developing modern Vue-based web apps with clean routing and structure."
		},
		{
			name: "Tailwind CSS",
			nameEn: "Tailwind CSS",
			category: "Frontend Development",
			note: "Styling responsif, layout grid, dan konsistensi komponen antarmuka.",
			noteEn: "Responsive styling, grid layouts, and consistent UI components."
		},
		{
			name: "PHP",
			nameEn: "PHP",
			category: "Backend Development",
			note: "Pengembangan logika server, pengolahan data, dan integrasi sistem backend.",
			noteEn: "Server-side logic, data processing, and backend system integration."
		},
		{
			name: "Laravel",
			nameEn: "Laravel",
			category: "Backend Development",
			note: "Membangun REST API, autentikasi, routing, dan aplikasi web full-stack terstruktur.",
			noteEn: "Building structured full-stack web apps, REST APIs, routing, and authentication."
		},
		{
			name: "MySQL",
			nameEn: "MySQL",
			category: "Database",
			note: "Perancangan relasi tabel, query data, dan pengelolaan basis data aplikasi.",
			noteEn: "Relational schema design, querying, and application database management."
		},
		{
			name: "Git",
			nameEn: "Git",
			category: "Tools & Technologies",
			note: "Version control, manajemen commit, dan pelacakan perubahan kode.",
			noteEn: "Version control, commit management, and code change tracking."
		},
		{
			name: "GitHub",
			nameEn: "GitHub",
			category: "Tools & Technologies",
			note: "Penyimpanan repositori, riwayat proyek, dan kolaborasi kode.",
			noteEn: "Repository hosting, project history, and code collaboration."
		},
		{
			name: "VS Code",
			nameEn: "VS Code",
			category: "Tools & Technologies",
			note: "Editor utama untuk menulis, men-debug, dan merapikan kode proyek.",
			noteEn: "Primary code editor for writing, debugging, and organizing projects."
		}
	],
	projects: [{
		id: "project-placeholder-1",
		title: "Placeholder Proyek (Siap Dikirim)",
		titleEn: "Project Placeholder (Ready to Fill)",
		category: "Web / App",
		description: "Siap diisi dengan proyek praktik, sekolah, atau karya yang akan kamu kirimkan.",
		descriptionEn: "Ready to be filled with school projects, practice apps, or personal works.",
		stack: ["Akan diisi"],
		stackEn: ["To be added"],
		image: "/images/project-placeholder.svg",
		liveUrl: "",
		repoUrl: "https://github.com/rhmtxml",
		highlights: ["Menunggu data proyek dari kamu"],
		highlightsEn: ["Awaiting project details"]
	}]
};

export { Clock as C, FolderKanban as F, Github as G, Instagram as I, useWildMotion as a, createLucideIcon as c, portfolioData as p, ssrRenderList as s, useSitePreferences as u };
//# sourceMappingURL=portfolioData-Bl0f8wk5.mjs.map
