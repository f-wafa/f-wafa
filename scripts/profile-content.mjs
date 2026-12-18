/* Copy and configuration for the generated profile. English is the primary locale,
   Indonesian the secondary one; the wording follows the site at f-wafa.vercel.app. */

const GITHUB = "https://github.com/f-wafa";
const MAIL = "mailto:faizsyaifulwafa@gmail.com";
const COFFEE = "https://buymeacoffee.com/izzpaiizzz";
const LINKEDIN = "https://www.linkedin.com/in/faiz-syaiful-wafa";

const SOCIALS = [
  { key: "coffee", label: "Buy Me A Coffee", href: COFFEE, icon: "coffee", accent: "#ffdd00", accentDark: "#ffdd00" },
  { key: "linkedin", label: "LinkedIn", href: LINKEDIN, icon: "linkedin", accent: "#0a66c2", accentDark: "#4aa3ff" },
  { key: "gmail", label: "Gmail", href: MAIL, icon: "mail", accent: "#ea4335", accentDark: "#ff7b6e" },
  { key: "instagram", label: "Instagram", href: "https://instagram.com/izzpaiizzz", icon: "instagram", accent: "#e4405f", accentDark: "#ff7a9a" },
  { key: "tiktok", label: "TikTok", href: "https://tiktok.com/@izzpaiizzz", icon: "tiktok", accent: "#111111", accentDark: "#f2efe8" },
  { key: "youtube", label: "YouTube", href: "https://youtube.com/@izzpaiiiizzzz", icon: "youtube", accent: "#ff0000", accentDark: "#ff5a5a" },
];

const TECH_GROUPS = [
  {
    key: "frontend",
    title: "Languages and frontend",
    titleId: "Bahasa dan frontend",
    items: [
      { key: "javascript", label: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", color: "#f7df1e" },
      { key: "typescript", label: "TypeScript", href: "https://www.typescriptlang.org/", color: "#3178c6" },
      { key: "react", label: "React", href: "https://react.dev/", color: "#61dafb" },
      { key: "nextjs", label: "Next.js", href: "https://nextjs.org/", color: "#000000" },
      { key: "tailwind", label: "Tailwind CSS", href: "https://tailwindcss.com/", color: "#38b2ac" },
      { key: "html", label: "HTML5", href: "https://developer.mozilla.org/en-US/docs/Web/HTML", color: "#e34f26" },
      { key: "css", label: "CSS3", href: "https://developer.mozilla.org/en-US/docs/Web/CSS", color: "#1572b6" },
      { key: "markdown", label: "Markdown", href: "https://www.markdownguide.org/", color: "#000000" },
    ],
  },
  {
    key: "backend",
    title: "Backend and tools",
    titleId: "Backend dan alat",
    items: [
      { key: "node", label: "Node.js", href: "https://nodejs.org/", color: "#339933" },
      { key: "mongodb", label: "MongoDB", href: "https://www.mongodb.com/", color: "#4ea94b" },
      { key: "git", label: "Git", href: "https://git-scm.com/", color: "#f05032" },
      { key: "github", label: "GitHub", href: "https://github.com/", color: "#181717" },
      { key: "npm", label: "npm", href: "https://www.npmjs.com/", color: "#cb3837" },
    ],
  },
  {
    key: "design",
    title: "Design and hosting",
    titleId: "Desain dan hosting",
    items: [
      { key: "figma", label: "Figma", href: "https://www.figma.com/", color: "#f24e1e" },
      { key: "canva", label: "Canva", href: "https://www.canva.com/", color: "#00c4cc" },
      { key: "vercel", label: "Vercel", href: "https://vercel.com/", color: "#000000" },
      { key: "pages", label: "GitHub Pages", href: "https://pages.github.com/", color: "#222222" },
    ],
  },
];

const OWN = [
  { name: "portfolio", href: `${GITHUB}/portfolio` },
  { name: "code-to-snippet", href: `${GITHUB}/code-to-snippet` },
  { name: "taskvas", href: `${GITHUB}/taskvas` },
];

export const content = {
  login: "f-wafa",
  github: GITHUB,
  site: "https://f-wafa.vercel.app",

  hero: {
    title: "Faiz Syaiful Wafa",
  },

  socials: SOCIALS,
  techGroups: TECH_GROUPS,
  own: OWN,

  /* Other people's repositories that took a pull request from @f-wafa.
     Empty today, but the generator already knows how to render the table. */
  upstream: [],

  /* Light and dark URLs for the same card. build-profile.mjs wraps each pair in <picture>,
     so GitHub picks the palette that matches the reader's theme. Colours mirror PALETTE.
     The language and streak cards are served by the portfolio; see docs/readme-cards.md
     before changing those URLs. */
  stats: {
    card: {
      light: "https://f-wafa.vercel.app/readme/stats.svg",
      dark: "https://f-wafa.vercel.app/readme/stats.svg?theme=dark",
    },
    languages: {
      light: "https://f-wafa.vercel.app/readme/languages.svg",
      dark: "https://f-wafa.vercel.app/readme/languages.svg?theme=dark",
    },
    streak: {
      light: "https://f-wafa.vercel.app/readme/streak.svg",
      dark: "https://f-wafa.vercel.app/readme/streak.svg?theme=dark",
    },
  },

  locales: {
    en: {
      dir: "en",
      readme: "README.md",
      switchTo: "README.id.md",
      lang: "English",
      switcher: '<p><b>English</b> · <a href="README.id.md">Bahasa Indonesia</a></p>',
      tagline: "SMK student in network engineering. I build small web tools after class.",
      aboutHeading: "## About",
      aboutPoints: [
        "I'm Faiz, an SMK student in Computer Network Engineering (TKJ) in Indonesia.",
        "I like cats.",
      ],
      nowLabel: "Now",
      nowText: "Building small web tools after class.",
      aboutBody: [
        "School fills most of the week with networking. Web development happens after class: reading docs, building small tools, and fixing bugs until I understand them.",
        "code-to-snippet started as a chore I kept doing by hand. Taskvas came from wanting a local place to review the prototypes AI agents write. The portfolio exists because the tools needed a place to live. None of them came together in a single draft.",
        "I like interfaces that feel quick and quiet. The repositories stay public so the progress is easy to check, including the messy parts.",
      ],
      techHeading: "## Tech Stack",
      techIntro: "What I reach for on small projects.",
      reposHeading: "## Projects",
      reposIntro: "School takes most of the week, so I keep projects small enough to finish.",
      table: { repo: "Repository", what: "What it is", stars: "Stars", forks: "Forks", merged: "Merged PRs" },
      repoDesc: {
        portfolio: "My portfolio site, with the layout, writing, and WebGL hero in one repository.",
        "code-to-snippet": "A browser tool that turns plain code into VS Code snippets, including the escaping and tab stops.",
        taskvas: "A local task board and Figma-like canvas where AI agents write plain HTML/CSS prototypes for you to review on 127.0.0.1.",
      },
      upstreamHeading: "Merged into other people's projects",
      upstreamDesc: {},
      statsHeading: "## GitHub Stats",
      statsLead: "Pulled from my public GitHub profile.",
      statsAlt: { card: "GitHub Stats", languages: "Top Languages", streak: "GitHub Streak" },
      streakHeading: "## Streak",
      streakLead: "Days with a commit.",
    },

    id: {
      dir: "id",
      readme: "README.id.md",
      switchTo: "README.md",
      lang: "Bahasa Indonesia",
      switcher: '<p><a href="README.md">English</a> · <b>Bahasa Indonesia</b></p>',
      tagline: "Siswa SMK jurusan Teknik Komputer dan Jaringan. Membangun alat web kecil setelah kelas.",
      aboutHeading: "## Tentang",
      aboutPoints: [
        "Saya Faiz, siswa SMK jurusan Teknik Komputer dan Jaringan (TKJ) di Indonesia.",
        "Saya suka kucing.",
      ],
      nowLabel: "Sekarang",
      nowText: "Membangun alat web kecil setelah kelas.",
      aboutBody: [
        "Sekolah mengisi sebagian besar minggu dengan jaringan. Pengembangan web saya kerjakan setelah kelas: membaca dokumentasi, membuat alat kecil, dan menyelesaikan bug hingga saya paham.",
        "code-to-snippet berawal dari pekerjaan yang saya ulang terus secara manual. Taskvas lahir dari keinginan punya tempat lokal untuk meninjau prototipe yang ditulis agen AI. Repositori portfolio ada karena alat-alat itu membutuhkan tempat tinggal. Tidak ada yang selesai dalam satu draf.",
        "Saya suka antarmuka yang cepat dan tenang. Repositori saya biarkan publik supaya kemajuannya mudah diperiksa, termasuk bagian yang belum rapi.",
      ],
      techHeading: "## Teknologi",
      techIntro: "Yang saya gunakan untuk proyek kecil.",
      reposHeading: "## Proyek",
      reposIntro: "Sekolah menyita sebagian besar waktu saya, jadi saya menjaga proyek tetap kecil agar selesai.",
      table: { repo: "Repositori", what: "Isi", stars: "Bintang", forks: "Fork", merged: "PR digabung" },
      repoDesc: {
        portfolio: "Situs portofolio saya, dengan tata letak, tulisan, dan bagian pembuka WebGL dalam satu repositori.",
        "code-to-snippet": "Alat browser yang mengubah kode menjadi snippet VS Code, termasuk escaping dan tab stop.",
        taskvas: "Papan tugas dan kanvas ala Figma yang berjalan lokal, tempat agen AI menulis prototipe HTML/CSS polos untuk Anda tinjau di 127.0.0.1.",
      },
      upstreamHeading: "Di-merge ke proyek orang lain",
      upstreamDesc: {},
      statsHeading: "## Statistik GitHub",
      statsLead: "Diambil dari profil GitHub publik saya.",
      statsAlt: { card: "Statistik GitHub", languages: "Bahasa teratas", streak: "Streak GitHub" },
      streakHeading: "## Streak",
      streakLead: "Hari dengan commit.",
    },
  },
};

export default content;
